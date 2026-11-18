import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover } from "./Popover";

describe("Popover", () => {
  it("tertutup di awal; klik pemicu membuka dan menutup", async () => {
    render(<Popover content="Isi"><button>Buka</button></Popover>);
    const trigger = screen.getByRole("button", { name: "Buka" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    expect(screen.getByRole("dialog")).toHaveTextContent("Isi");
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(trigger).toHaveAttribute("aria-controls", screen.getByRole("dialog").id);
    await userEvent.click(trigger);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("pemicu mendapat aria-haspopup=dialog", () => {
    render(<Popover content="x"><button>Buka</button></Popover>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-haspopup", "dialog");
  });

  it("defaultOpen membuka sejak awal", () => {
    render(<Popover content="Isi" defaultOpen><button>B</button></Popover>);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("klik di luar menutup, klik di dalam tidak", async () => {
    render(
      <div>
        <Popover content={<span>Konten</span>} defaultOpen><button>B</button></Popover>
        <p>luar</p>
      </div>
    );
    await userEvent.click(screen.getByText("Konten"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await userEvent.click(screen.getByText("luar"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("Esc menutup dan mengembalikan fokus ke pemicu", async () => {
    render(<Popover content="x" defaultOpen><button>B</button></Popover>);
    await userEvent.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveFocus();
  });

  it("mode terkontrol: onOpenChange dipanggil dan status mengikuti prop", async () => {
    const onOpenChange = vi.fn();
    render(<Popover content="x" open={false} onOpenChange={onOpenChange}><button>B</button></Popover>);
    await userEvent.click(screen.getByRole("button"));
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
