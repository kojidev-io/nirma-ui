import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./Accordion";

const setup = (props: Partial<React.ComponentProps<typeof Accordion>> = {}) =>
  render(
    <Accordion {...props}>
      <AccordionItem value="a">
        <AccordionTrigger>A</AccordionTrigger>
        <AccordionContent>Isi A</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>B</AccordionTrigger>
        <AccordionContent>Isi B</AccordionContent>
      </AccordionItem>
    </Accordion>
  );

const trig = (n: string) => screen.getByRole("button", { name: n });

describe("Accordion", () => {
  it("semua panel tertutup di awal", () => {
    setup();
    expect(trig("A")).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("Isi A")).not.toBeInTheDocument();
  });

  it("defaultValue membuka panel sejak awal", () => {
    setup({ defaultValue: "b" });
    expect(screen.getByText("Isi B")).toBeInTheDocument();
    expect(trig("B")).toHaveAttribute("aria-expanded", "true");
  });

  it("single: membuka satu menutup yang lain", async () => {
    setup({ defaultValue: "a" });
    await userEvent.click(trig("B"));
    expect(screen.queryByText("Isi A")).not.toBeInTheDocument();
    expect(screen.getByText("Isi B")).toBeInTheDocument();
  });

  it("single collapsible: klik panel terbuka menutupnya", async () => {
    setup({ defaultValue: "a" });
    await userEvent.click(trig("A"));
    expect(screen.queryByText("Isi A")).not.toBeInTheDocument();
  });

  it("single collapsible=false: panel terbuka tidak bisa ditutup", async () => {
    setup({ defaultValue: "a", collapsible: false });
    await userEvent.click(trig("A"));
    expect(screen.getByText("Isi A")).toBeInTheDocument();
  });

  it("multiple: beberapa panel terbuka sekaligus", async () => {
    setup({ type: "multiple" });
    await userEvent.click(trig("A"));
    await userEvent.click(trig("B"));
    expect(screen.getByText("Isi A")).toBeInTheDocument();
    expect(screen.getByText("Isi B")).toBeInTheDocument();
    await userEvent.click(trig("A"));
    expect(screen.queryByText("Isi A")).not.toBeInTheDocument();
  });

  it("onValueChange menerima daftar nilai terbuka", async () => {
    const onValueChange = vi.fn();
    setup({ type: "multiple", onValueChange });
    await userEvent.click(trig("A"));
    await userEvent.click(trig("B"));
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
  });

  it("terkontrol: tampilan mengikuti value, bukan klik", async () => {
    const onValueChange = vi.fn();
    setup({ value: "a", onValueChange });
    await userEvent.click(trig("B"));
    expect(onValueChange).toHaveBeenCalledWith(["b"]);
    expect(screen.getByText("Isi A")).toBeInTheDocument();
    expect(screen.queryByText("Isi B")).not.toBeInTheDocument();
  });

  it("item menandai data-state open/closed", async () => {
    const { container } = setup();
    const item = container.querySelector('[data-state]')!;
    expect(item).toHaveAttribute("data-state", "closed");
    await userEvent.click(trig("A"));
    expect(item).toHaveAttribute("data-state", "open");
  });

  it("item disabled tidak bisa dibuka lewat keyboard", async () => {
    render(
      <Accordion>
        <AccordionItem value="a" disabled>
          <AccordionTrigger>A</AccordionTrigger>
          <AccordionContent>Isi A</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    trig("A").focus();
    await userEvent.keyboard("{Enter}");
    expect(screen.queryByText("Isi A")).not.toBeInTheDocument();
  });

  it("subkomponen di luar induknya melempar error", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<AccordionItem value="x">x</AccordionItem>)).toThrow(/Accordion/);
    expect(() => render(<AccordionTrigger>x</AccordionTrigger>)).toThrow(/AccordionItem/);
  });
});
