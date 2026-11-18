import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Stepper } from "./Stepper";

const steps = [{ title: "Akun" }, { title: "Profil", description: "Isi data" }, { title: "Selesai" }];

describe("Stepper", () => {
  it("menandai langkah aktif dengan aria-current=step", () => {
    render(<Stepper steps={steps} currentStep={1} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).not.toHaveAttribute("aria-current");
    expect(items[1]).toHaveAttribute("aria-current", "step");
    expect(items[2]).not.toHaveAttribute("aria-current");
  });

  it("langkah mendatang menampilkan nomor, langkah selesai menampilkan centang", () => {
    render(<Stepper steps={steps} currentStep={1} />);
    const items = screen.getAllByRole("listitem");
    expect(items[0].querySelector("svg")).toBeInTheDocument();
    expect(items[1]).toHaveTextContent("2");
    expect(items[2]).toHaveTextContent("3");
  });

  it("menampilkan deskripsi", () => {
    render(<Stepper steps={steps} currentStep={0} />);
    expect(screen.getByText("Isi data")).toBeInTheDocument();
  });

  it("onStepClick: hanya langkah selesai yang bisa diklik", async () => {
    const onStepClick = vi.fn();
    render(<Stepper steps={steps} currentStep={2} onStepClick={onStepClick} />);
    expect(screen.getAllByRole("button")).toHaveLength(2);
    await userEvent.click(screen.getByRole("button", { name: /Akun/ }));
    expect(onStepClick).toHaveBeenCalledWith(0);
  });

  it("tanpa onStepClick tidak ada tombol", () => {
    render(<Stepper steps={steps} currentStep={2} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("currentStep sama dengan jumlah langkah menandai semuanya selesai", () => {
    render(<Stepper steps={steps} currentStep={3} />);
    const items = screen.getAllByRole("listitem");
    items.forEach((li) => expect(li.querySelector("svg")).toBeInTheDocument());
    items.forEach((li) => expect(li).not.toHaveAttribute("aria-current"));
  });
});
