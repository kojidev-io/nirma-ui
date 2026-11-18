import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Switch } from "./Switch";

describe("Switch", () => {
  it("memiliki role switch dengan aria-checked awal", () => {
    const { rerender } = render(<Switch label="Notifikasi" />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
    rerender(<Switch label="Notifikasi" defaultChecked />);
  });

  it("defaultChecked menjadi status awal", () => {
    render(<Switch defaultChecked label="A" />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("klik pada switch mengubah status tepat satu kali", async () => {
    const onChange = vi.fn();
    render(<Switch label="A" onChange={onChange} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  it("klik pada teks label mengubah status tepat satu kali", async () => {
    const onChange = vi.fn();
    render(<Switch label="Notifikasi" onChange={onChange} />);
    await userEvent.click(screen.getByText("Notifikasi"));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("Spasi dan Enter mengubah status", async () => {
    const onChange = vi.fn();
    render(<Switch label="A" onChange={onChange} />);
    screen.getByRole("switch").focus();
    await userEvent.keyboard(" ");
    await userEvent.keyboard("{Enter}");
    expect(onChange.mock.calls.map((c) => c[0])).toEqual([true, false]);
  });

  it("terkontrol: status mengikuti prop checked", async () => {
    const onChange = vi.fn();
    render(<Switch checked={false} onChange={onChange} label="A" />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
  });

  it("disabled: tidak berubah, tidak bisa difokus", async () => {
    const onChange = vi.fn();
    render(<Switch disabled onChange={onChange} label="A" />);
    const sw = screen.getByRole("switch");
    expect(sw).toHaveAttribute("tabindex", "-1");
    await userEvent.click(sw);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("menampilkan deskripsi dan meneruskan name ke input", () => {
    const { container } = render(<Switch label="A" description="Penjelasan" name="notif" />);
    expect(screen.getByText("Penjelasan")).toBeInTheDocument();
    expect(container.querySelector("input")).toHaveAttribute("name", "notif");
  });
});
