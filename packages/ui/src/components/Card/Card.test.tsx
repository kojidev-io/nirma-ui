import { render, screen } from "@testing-library/react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./Card";

describe("Card", () => {
  it("merender seluruh bagian komposisi", () => {
    render(
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>Judul</CardTitle>
          <CardDescription>Deskripsi</CardDescription>
        </CardHeader>
        <CardContent>Isi</CardContent>
        <CardFooter>Kaki</CardFooter>
      </Card>
    );
    expect(screen.getByRole("heading", { name: "Judul", level: 3 })).toBeInTheDocument();
    expect(screen.getByText("Deskripsi")).toBeInTheDocument();
    expect(screen.getByText("Isi")).toBeInTheDocument();
    expect(screen.getByText("Kaki")).toBeInTheDocument();
  });

  it("CardTitle mendukung level heading lewat prop as", () => {
    render(<CardTitle as="h1">T</CardTitle>);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("meneruskan className dan ref", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<Card ref={ref} className="x" />);
    expect(ref.current).toHaveClass("x");
  });
});
