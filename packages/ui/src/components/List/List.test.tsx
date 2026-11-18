import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { List, ListItem } from "./List";

describe("List", () => {
  it("merender judul, deskripsi, leading, dan trailing", () => {
    render(
      <List>
        <ListItem title="Ayu" description="Desainer" leading={<i>L</i>} trailing={<b>T</b>} />
      </List>
    );
    expect(screen.getByText("Ayu")).toBeInTheDocument();
    expect(screen.getByText("Desainer")).toBeInTheDocument();
    expect(screen.getByText("L")).toBeInTheDocument();
    expect(screen.getByText("T")).toBeInTheDocument();
  });

  it("item non-interaktif tidak bisa difokus dan tanpa role button", () => {
    render(<List><ListItem title="A" /></List>);
    const item = screen.getByRole("listitem");
    expect(item).not.toHaveAttribute("tabindex");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("item interaktif: klik, Enter, dan Spasi memicu onClick", async () => {
    const onClick = vi.fn();
    render(<List><ListItem title="A" interactive onClick={onClick} /></List>);
    const item = screen.getByRole("button");
    await userEvent.click(item);
    item.focus();
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("item disabled tidak memicu onClick dan tidak bisa difokus", async () => {
    const onClick = vi.fn();
    render(<List><ListItem title="A" interactive disabled onClick={onClick} /></List>);
    const item = screen.getByRole("button");
    expect(item).toHaveAttribute("aria-disabled", "true");
    expect(item).not.toHaveAttribute("tabindex");
    await userEvent.click(item);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("active menandai aria-current", () => {
    render(<List><ListItem title="A" active /></List>);
    expect(screen.getByRole("listitem")).toHaveAttribute("aria-current", "true");
  });
});
