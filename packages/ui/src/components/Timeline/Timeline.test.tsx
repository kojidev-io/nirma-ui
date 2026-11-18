import { render, screen, within } from "@testing-library/react";
import { Timeline } from "./Timeline";

describe("Timeline", () => {
  const items = [
    { title: "Dibuat", time: "09:00", description: "Selesai", status: "success" as const },
    { title: "Dikirim" },
  ];

  it("merender ol dengan satu li per item", () => {
    render(<Timeline items={items} />);
    const list = screen.getByRole("list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
  });

  it("menampilkan judul, waktu, dan deskripsi", () => {
    render(<Timeline items={items} />);
    expect(screen.getByText("Dibuat")).toBeInTheDocument();
    expect(screen.getByText("09:00")).toBeInTheDocument();
    expect(screen.getByText("Selesai")).toBeInTheDocument();
  });

  it("tidak ada garis penghubung setelah item terakhir", () => {
    const { container } = render(<Timeline items={items} />);
    const lis = container.querySelectorAll("li");
    // rail adalah div pertama di tiap li: marker + garis (item biasa), marker saja (item terakhir)
    expect(lis[0].firstElementChild!.children).toHaveLength(2);
    expect(lis[1].firstElementChild!.children).toHaveLength(1);
  });

  it("list kosong tidak error", () => {
    render(<Timeline items={[]} />);
    expect(screen.getByRole("list")).toBeEmptyDOMElement();
  });
});
