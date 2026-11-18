import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./Tabs";

const setup = (props: Partial<React.ComponentProps<typeof Tabs>> = {}) =>
  render(
    <Tabs defaultValue="a" {...props}>
      <TabsList>
        <TabsTrigger value="a">A</TabsTrigger>
        <TabsTrigger value="b" disabled>B</TabsTrigger>
        <TabsTrigger value="c">C</TabsTrigger>
      </TabsList>
      <TabsContent value="a">Isi A</TabsContent>
      <TabsContent value="b">Isi B</TabsContent>
      <TabsContent value="c">Isi C</TabsContent>
    </Tabs>
  );

describe("Tabs", () => {
  it("menampilkan hanya panel tab aktif dengan hubungan aria yang benar", () => {
    setup();
    const tab = screen.getByRole("tab", { name: "A" });
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent("Isi A");
    expect(screen.queryByText("Isi C")).not.toBeInTheDocument();
    expect(tab).toHaveAttribute("aria-selected", "true");
    expect(tab).toHaveAttribute("aria-controls", panel.id);
    expect(panel).toHaveAttribute("aria-labelledby", tab.id);
  });

  it("roving tabindex: hanya tab aktif yang tabbable", () => {
    setup();
    expect(screen.getByRole("tab", { name: "A" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("tab", { name: "C" })).toHaveAttribute("tabindex", "-1");
  });

  it("klik tab mengganti panel", async () => {
    setup();
    await userEvent.click(screen.getByRole("tab", { name: "C" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Isi C");
    expect(screen.getByRole("tab", { name: "C" })).toHaveAttribute("aria-selected", "true");
  });

  it("tab disabled tidak bisa dipilih", async () => {
    const onValueChange = vi.fn();
    setup({ onValueChange });
    await userEvent.click(screen.getByRole("tab", { name: "B" }));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("ArrowRight/ArrowLeft berputar dan melewati tab disabled", async () => {
    setup();
    screen.getByRole("tab", { name: "A" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "C" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Isi C");
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "A" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "C" })).toHaveFocus();
  });

  it("Home dan End", async () => {
    setup();
    screen.getByRole("tab", { name: "A" }).focus();
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("tab", { name: "C" })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("tab", { name: "A" })).toHaveFocus();
  });

  it("terkontrol: value mengikuti prop dan onValueChange dipanggil", async () => {
    const onValueChange = vi.fn();
    setup({ value: "a", defaultValue: undefined, onValueChange });
    await userEvent.click(screen.getByRole("tab", { name: "C" }));
    expect(onValueChange).toHaveBeenCalledWith("c");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Isi A");
  });

  it("onClick yang preventDefault membatalkan perpindahan tab", async () => {
    render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b" onClick={(e) => e.preventDefault()}>B</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Isi A</TabsContent>
      </Tabs>
    );
    await userEvent.click(screen.getByRole("tab", { name: "B" }));
    expect(screen.getByRole("tab", { name: "A" })).toHaveAttribute("aria-selected", "true");
  });

  it("subkomponen di luar Tabs melempar error yang jelas", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<TabsTrigger value="x">x</TabsTrigger>)).toThrow(/within <Tabs>/);
  });
});
