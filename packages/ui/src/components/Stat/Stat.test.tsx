import { render, screen } from "@testing-library/react";
import { Stat } from "./Stat";

describe("Stat", () => {
  it("menampilkan label, nilai, perubahan, dan helper", () => {
    render(<Stat label="Pendapatan" value="Rp 10" change="+5%" trend="up" helper="vs bulan lalu" />);
    expect(screen.getByText("Pendapatan")).toBeInTheDocument();
    expect(screen.getByText("Rp 10")).toBeInTheDocument();
    expect(screen.getByText("+5%")).toBeInTheDocument();
    expect(screen.getByText("vs bulan lalu")).toBeInTheDocument();
  });

  it("trend up/down menampilkan panah, neutral tidak", () => {
    const { container, rerender } = render(<Stat label="a" value="1" change="1" trend="up" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
    rerender(<Stat label="a" value="1" change="1" trend="neutral" />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("tanpa change dan helper, footer tidak dirender", () => {
    render(<Stat label="a" value="1" data-testid="s" />);
    expect(screen.getByTestId("s").children).toHaveLength(2);
  });
});
