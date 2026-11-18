import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { OTPInput } from "./OTPInput";

const box = (n: number) => screen.getByRole("textbox", { name: new RegExp(`^Karakter ${n} dari`) });
const boxes = () => screen.getAllByRole("textbox");
const code = () => boxes().map((b) => (b as HTMLInputElement).value).join("");

describe("OTPInput", () => {
  it("merender sejumlah length kotak dengan label aksesibel", () => {
    render(<OTPInput length={4} />);
    expect(boxes()).toHaveLength(4);
    expect(box(1)).toHaveAttribute("aria-label", "Karakter 1 dari 4");
  });

  it("mengetik mengisi berurutan dan memindahkan fokus", async () => {
    render(<OTPInput length={4} />);
    box(1).focus();
    await userEvent.keyboard("12");
    expect(code()).toBe("12");
    expect(box(3)).toHaveFocus();
  });

  it("onComplete dipanggil sekali saat semua kotak terisi; onValueChange tiap perubahan", async () => {
    const onComplete = vi.fn();
    const onValueChange = vi.fn();
    render(<OTPInput length={3} onComplete={onComplete} onValueChange={onValueChange} />);
    box(1).focus();
    await userEvent.keyboard("123");
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith("123");
    expect(onValueChange).toHaveBeenLastCalledWith("123");
  });

  it("numeric menolak huruf; alphanumeric menerimanya", async () => {
    const { unmount } = render(<OTPInput length={3} />);
    box(1).focus();
    await userEvent.keyboard("a1");
    expect(code()).toBe("1");
    unmount();
    render(<OTPInput length={3} type="alphanumeric" />);
    box(1).focus();
    await userEvent.keyboard("a1");
    expect(code()).toBe("a1");
  });

  it("karakter simbol ditolak pada alphanumeric", async () => {
    render(<OTPInput length={3} type="alphanumeric" />);
    box(1).focus();
    await userEvent.keyboard("!a");
    expect(code()).toBe("a");
  });

  it("Backspace menghapus karakter di kotak, lalu mundur saat kotak kosong", async () => {
    render(<OTPInput length={4} defaultValue="12" />);
    box(3).focus();
    await userEvent.keyboard("{Backspace}");
    expect(code()).toBe("1");
    expect(box(2)).toHaveFocus();
  });

  it("paste mengisi banyak kotak sekaligus dan membersihkan karakter tak valid", () => {
    const onComplete = vi.fn();
    render(<OTPInput length={4} onComplete={onComplete} />);
    box(1).focus();
    fireEvent.paste(box(1), { clipboardData: { getData: () => "1-2 3 4" } });
    expect(code()).toBe("1234");
    expect(onComplete).toHaveBeenCalledWith("1234");
  });

  it("paste lebih panjang dipotong sesuai length", () => {
    render(<OTPInput length={3} />);
    box(1).focus();
    fireEvent.paste(box(1), { clipboardData: { getData: () => "98765" } });
    expect(code()).toBe("987");
  });

  it("fokus tidak melompati kotak kosong pertama", () => {
    render(<OTPInput length={4} defaultValue="1" />);
    box(4).focus();
    expect(box(2)).toHaveFocus();
  });

  it("ArrowLeft/ArrowRight berpindah antar kotak", async () => {
    render(<OTPInput length={4} defaultValue="123" />);
    box(3).focus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(box(2)).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(box(3)).toHaveFocus();
  });

  it("mask memakai input password", () => {
    render(<OTPInput length={3} mask defaultValue="12" />);
    // password input tidak punya role textbox; cek lewat label.
    expect(screen.getByLabelText("Karakter 1 dari 3")).toHaveAttribute("type", "password");
  });

  it("terkontrol: nilai mengikuti prop", async () => {
    const onValueChange = vi.fn();
    render(<OTPInput length={3} value="12" onValueChange={onValueChange} />);
    expect(code()).toBe("12");
    box(3).focus();
    await userEvent.keyboard("9");
    expect(onValueChange).toHaveBeenCalledWith("129");
    expect(code()).toBe("12");
  });

  it("disabled menonaktifkan semua kotak", () => {
    render(<OTPInput length={3} disabled />);
    boxes().forEach((b) => expect(b).toBeDisabled());
  });

  it("label, error, dan input hidden", () => {
    const { container } = render(<OTPInput length={3} label="Kode" error="Salah" name="otp" defaultValue="12" />);
    expect(screen.getByRole("group", { name: "Kode" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Salah");
    expect(container.querySelector('input[type="hidden"][name="otp"]')).toHaveValue("12");
  });
});
