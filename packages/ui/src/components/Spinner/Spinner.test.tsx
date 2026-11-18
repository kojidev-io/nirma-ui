import { render, screen } from "@testing-library/react";
import { Spinner } from "./Spinner";

describe("Spinner", () => {
  it("role status dengan label bawaan", () => {
    render(<Spinner />);
    expect(screen.getByRole("status", { name: "Memuat" })).toBeInTheDocument();
  });

  it("label kustom", () => {
    render(<Spinner label="Menyimpan" />);
    expect(screen.getByRole("status", { name: "Menyimpan" })).toBeInTheDocument();
  });
});
