import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tree, type TreeNode } from "./Tree";

const data: TreeNode[] = [
  {
    id: "src",
    label: "src",
    children: [
      { id: "a", label: "a.ts" },
      { id: "b", label: "b.ts", disabled: true },
      { id: "c", label: "c.ts" },
    ],
  },
  { id: "pkg", label: "package.json" },
];

const item = (name: string) => screen.getByRole("treeitem", { name });

describe("Tree", () => {
  it("anak disembunyikan sampai induk dibuka", async () => {
    render(<Tree data={data} />);
    expect(screen.queryByText("a.ts")).not.toBeInTheDocument();
    await userEvent.click(item("src"));
    expect(screen.getByText("a.ts")).toBeInTheDocument();
    expect(item("src")).toHaveAttribute("aria-expanded", "true");
  });

  it("defaultExpanded membuka node sejak awal", () => {
    render(<Tree data={data} defaultExpanded={["src"]} />);
    expect(screen.getByText("a.ts")).toBeInTheDocument();
  });

  it("memilih daun memanggil onSelect dan menandai aria-selected", async () => {
    const onSelect = vi.fn();
    render(<Tree data={data} defaultExpanded={["src"]} onSelect={onSelect} />);
    await userEvent.click(item("a.ts"));
    expect(onSelect).toHaveBeenCalledWith("a", expect.objectContaining({ id: "a" }));
    expect(item("a.ts")).toHaveAttribute("aria-selected", "true");
  });

  it("node disabled tidak bisa dipilih", async () => {
    const onSelect = vi.fn();
    render(<Tree data={data} defaultExpanded={["src"]} onSelect={onSelect} />);
    await userEvent.click(item("b.ts"));
    expect(onSelect).not.toHaveBeenCalled();
  });

  it("hanya satu treeitem yang tabbable (roving tabindex)", () => {
    render(<Tree data={data} defaultExpanded={["src"]} />);
    const tabbable = screen.getAllByRole("treeitem").filter((n) => n.getAttribute("tabindex") === "0");
    expect(tabbable).toHaveLength(1);
  });

  describe("keyboard", () => {
    it("ArrowDown / ArrowUp berpindah fokus dan melewati node disabled", async () => {
      render(<Tree data={data} defaultExpanded={["src"]} />);
      item("src").focus();
      await userEvent.keyboard("{ArrowDown}");
      expect(item("a.ts")).toHaveFocus();
      await userEvent.keyboard("{ArrowDown}");
      expect(item("c.ts")).toHaveFocus();
      await userEvent.keyboard("{ArrowUp}");
      expect(item("a.ts")).toHaveFocus();
    });

    it("ArrowRight membuka lalu masuk ke anak; ArrowLeft menutup lalu ke induk", async () => {
      render(<Tree data={data} />);
      item("src").focus();
      await userEvent.keyboard("{ArrowRight}");
      expect(item("src")).toHaveAttribute("aria-expanded", "true");
      await userEvent.keyboard("{ArrowRight}");
      expect(item("a.ts")).toHaveFocus();
      await userEvent.keyboard("{ArrowLeft}");
      expect(item("src")).toHaveFocus();
      await userEvent.keyboard("{ArrowLeft}");
      expect(item("src")).toHaveAttribute("aria-expanded", "false");
    });

    it("Home dan End melompat ke node pertama dan terakhir yang terlihat", async () => {
      render(<Tree data={data} defaultExpanded={["src"]} />);
      item("a.ts").focus();
      await userEvent.keyboard("{End}");
      expect(item("package.json")).toHaveFocus();
      await userEvent.keyboard("{Home}");
      expect(item("src")).toHaveFocus();
    });

    it("Enter memilih node", async () => {
      const onSelect = vi.fn();
      render(<Tree data={data} onSelect={onSelect} />);
      item("package.json").focus();
      await userEvent.keyboard("{Enter}");
      expect(onSelect).toHaveBeenCalledWith("pkg", expect.anything());
    });
  });

  it("mode terkontrol: expanded dikendalikan parent", async () => {
    const onExpandedChange = vi.fn();
    render(<Tree data={data} expanded={[]} onExpandedChange={onExpandedChange} />);
    await userEvent.click(item("src"));
    expect(onExpandedChange).toHaveBeenCalledWith(["src"]);
    expect(screen.queryByText("a.ts")).not.toBeInTheDocument();
  });
});
