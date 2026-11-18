import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toggle, ToggleGroup, ToggleGroupItem } from "./Toggle";

describe("Toggle", () => {
  it("tidak terkontrol: berganti aria-pressed saat diklik", async () => {
    render(<Toggle>Bold</Toggle>);
    const btn = screen.getByRole("button", { name: "Bold" });
    expect(btn).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "true");
  });

  it("terkontrol: status mengikuti prop dan memanggil callback", async () => {
    const onChange = vi.fn();
    render(<Toggle pressed={false} onPressedChange={onChange}>T</Toggle>);
    const btn = screen.getByRole("button");
    await userEvent.click(btn);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(btn).toHaveAttribute("aria-pressed", "false");
  });

  it("onClick yang memanggil preventDefault membatalkan perubahan", async () => {
    render(<Toggle onClick={(e) => e.preventDefault()}>T</Toggle>);
    const btn = screen.getByRole("button");
    await userEvent.click(btn);
    expect(btn).toHaveAttribute("aria-pressed", "false");
  });
});

describe("ToggleGroup", () => {
  const setup = (type: "single" | "multiple", onValueChange = vi.fn()) => {
    render(
      <ToggleGroup type={type} onValueChange={onValueChange}>
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>
    );
    return { a: screen.getByRole("button", { name: "A" }), b: screen.getByRole("button", { name: "B" }), onValueChange };
  };

  it("single: hanya satu item aktif", async () => {
    const { a, b } = setup("single");
    await userEvent.click(a);
    await userEvent.click(b);
    expect(a).toHaveAttribute("aria-pressed", "false");
    expect(b).toHaveAttribute("aria-pressed", "true");
  });

  it("single: klik item aktif menonaktifkannya", async () => {
    const { a, onValueChange } = setup("single");
    await userEvent.click(a);
    await userEvent.click(a);
    expect(onValueChange).toHaveBeenLastCalledWith([]);
  });

  it("multiple: beberapa item bisa aktif", async () => {
    const { a, b, onValueChange } = setup("multiple");
    await userEvent.click(a);
    await userEvent.click(b);
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
  });

  it("disabled menonaktifkan seluruh item", () => {
    render(
      <ToggleGroup disabled>
        <ToggleGroupItem value="a">A</ToggleGroupItem>
      </ToggleGroup>
    );
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("ToggleGroupItem di luar grup melempar error", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<ToggleGroupItem value="x">X</ToggleGroupItem>)).toThrow(/ToggleGroup/);
  });
});
