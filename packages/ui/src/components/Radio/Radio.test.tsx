import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Radio, RadioGroup } from "./Radio";

const setup = (props: Partial<React.ComponentProps<typeof RadioGroup>> = {}) =>
  render(
    <RadioGroup aria-label="Pilihan" {...props}>
      <Radio value="a" label="A" />
      <Radio value="b" label="B" />
      <Radio value="c" label="C" disabled />
    </RadioGroup>
  );

describe("Radio", () => {
  it("radiogroup berlabel dengan semua radio", () => {
    setup();
    expect(screen.getByRole("radiogroup", { name: "Pilihan" })).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
  });

  it("tidak ada yang terpilih di awal; defaultValue memilih satu", () => {
    const { unmount } = setup();
    screen.getAllByRole("radio").forEach((r) => expect(r).not.toBeChecked());
    unmount();
    setup({ defaultValue: "b" });
    expect(screen.getByRole("radio", { name: "B" })).toBeChecked();
  });

  it("memilih radio hanya menyisakan satu yang terpilih", async () => {
    const onChange = vi.fn();
    setup({ onChange });
    await userEvent.click(screen.getByText("A"));
    await userEvent.click(screen.getByText("B"));
    expect(onChange).toHaveBeenCalledWith("a");
    expect(onChange).toHaveBeenLastCalledWith("b");
    expect(screen.getByRole("radio", { name: "A" })).not.toBeChecked();
    expect(screen.getByRole("radio", { name: "B" })).toBeChecked();
  });

  it("onChange dipanggil tepat sekali per klik", async () => {
    const onChange = vi.fn();
    setup({ onChange });
    await userEvent.click(screen.getByText("A"));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("terkontrol: pilihan mengikuti prop value", async () => {
    const onChange = vi.fn();
    setup({ value: "a", onChange });
    await userEvent.click(screen.getByText("B"));
    expect(onChange).toHaveBeenCalledWith("b");
    expect(screen.getByRole("radio", { name: "A" })).toBeChecked();
  });

  it("radio disabled tidak bisa dipilih", async () => {
    const onChange = vi.fn();
    setup({ onChange });
    await userEvent.click(screen.getByText("C"));
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("radio", { name: "C" })).toBeDisabled();
  });

  it("grup disabled menonaktifkan semua radio", async () => {
    const onChange = vi.fn();
    setup({ disabled: true, onChange });
    screen.getAllByRole("radio").forEach((r) => expect(r).toBeDisabled());
    await userEvent.click(screen.getByText("A"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("name dan required diteruskan ke input; aria-required pada grup", () => {
    setup({ name: "huruf", required: true });
    screen.getAllByRole("radio").forEach((r) => {
      expect(r).toHaveAttribute("name", "huruf");
      expect(r).toBeRequired();
    });
    expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-required", "true");
  });

  it("menampilkan deskripsi", () => {
    render(
      <RadioGroup aria-label="g">
        <Radio value="a" label="A" description="Penjelasan" />
      </RadioGroup>
    );
    expect(screen.getByText("Penjelasan")).toBeInTheDocument();
  });
});
