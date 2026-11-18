import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Breadcrumb } from "./Breadcrumb";

describe("Breadcrumb", () => {
  it("item terakhir adalah halaman saat ini dan bukan tautan", () => {
    render(<Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Docs", href: "/docs" }]} />);
    expect(screen.getByText("Docs")).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("link", { name: "Docs" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
  });

  it("item dengan onClick tanpa href menjadi tombol", async () => {
    const onClick = vi.fn();
    render(<Breadcrumb items={[{ label: "Home", onClick }, { label: "Cur" }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Home" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("item tanpa href dan onClick berupa teks biasa", () => {
    render(<Breadcrumb items={[{ label: "Plain" }, { label: "Cur" }]} />);
    expect(screen.queryByRole("link", { name: "Plain" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Plain" })).not.toBeInTheDocument();
    expect(screen.getByText("Plain")).toBeInTheDocument();
  });

  it("pemisah ada di antara item, bukan setelah yang terakhir", () => {
    render(<Breadcrumb items={[{ label: "A", href: "/" }, { label: "B", href: "/b" }, { label: "C" }]} separator=">" />);
    expect(screen.getAllByText(">")).toHaveLength(2);
  });

  it("landmark nav berlabel Breadcrumb", () => {
    render(<Breadcrumb items={[{ label: "A" }]} />);
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
  });
});
