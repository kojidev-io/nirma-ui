import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("merender children dan memanggil onClick", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Simpan</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Simpan" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled tidak memanggil onClick", async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>X</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("isLoading menonaktifkan tombol dan menyembunyikan ikon", async () => {
    const onClick = vi.fn();
    render(
      <Button isLoading onClick={onClick} leftIcon={<i>L</i>} rightIcon={<i>R</i>}>
        Kirim
      </Button>
    );
    const btn = screen.getByRole("button");
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute("aria-disabled", "true");
    expect(screen.queryByText("L")).not.toBeInTheDocument();
    expect(screen.queryByText("R")).not.toBeInTheDocument();
    await userEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("menampilkan leftIcon dan rightIcon saat tidak loading", () => {
    render(<Button leftIcon={<i>L</i>} rightIcon={<i>R</i>}>X</Button>);
    expect(screen.getByText("L")).toBeInTheDocument();
    expect(screen.getByText("R")).toBeInTheDocument();
  });

  it("meneruskan ref, className, dan atribut native", () => {
    const ref = { current: null as HTMLButtonElement | null };
    render(<Button ref={ref} className="x" type="submit" data-foo="1">X</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current).toHaveClass("x");
    expect(ref.current).toHaveAttribute("type", "submit");
    expect(ref.current).toHaveAttribute("data-foo", "1");
  });
});
