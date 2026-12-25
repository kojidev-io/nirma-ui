import { render, screen } from "@testing-library/react";
import { Sidebar, SidebarItem, SidebarSection } from "./Sidebar";

const tree = (collapsed: boolean) => (
  <Sidebar collapsed={collapsed} header="NirmaUI" footer={<span>Foot</span>}>
    <SidebarSection title="Workspace">
      <SidebarItem href="/p" icon={<i data-testid="ic" />} badge="12" active>
        Proyek
      </SidebarItem>
    </SidebarSection>
  </Sidebar>
);

describe("Sidebar", () => {
  it("mode terbuka: menampilkan judul seksi, label, dan badge", () => {
    render(tree(false));
    expect(screen.getByText("Workspace")).toBeInTheDocument();
    expect(screen.getByText("Proyek")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("Foot")).toBeInTheDocument();
  });

  it("mode ringkas: label, badge, dan judul seksi disembunyikan tetapi ikon tetap", () => {
    render(tree(true));
    expect(screen.queryByText("Workspace")).not.toBeInTheDocument();
    expect(screen.queryByText("Proyek")).not.toBeInTheDocument();
    expect(screen.queryByText("12")).not.toBeInTheDocument();
    expect(screen.getByTestId("ic")).toBeInTheDocument();
  });

  it("mode ringkas: link tetap punya nama aksesibel dan title", () => {
    render(tree(true));
    const link = screen.getByRole("link", { name: "Proyek" });
    expect(link).toHaveAttribute("title", "Proyek");
  });

  it("mode terbuka: tidak menambah title/aria-label berlebih", () => {
    render(tree(false));
    expect(screen.getByRole("link")).not.toHaveAttribute("title");
  });

  it("item aktif memakai aria-current=page", () => {
    render(tree(false));
    expect(screen.getByRole("link")).toHaveAttribute("aria-current", "page");
  });

  it("lebar mengikuti collapsed dan prop width", () => {
    const { rerender } = render(<Sidebar width={300}>x</Sidebar>);
    expect(screen.getByRole("complementary")).toHaveStyle({ width: "300px" });
    rerender(<Sidebar width={300} collapsed>x</Sidebar>);
    expect(screen.getByRole("complementary")).toHaveStyle({ width: "60px" });
  });
});
