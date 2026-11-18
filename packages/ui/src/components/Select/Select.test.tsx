import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "./Select";

const options = [
  { label: "Satu", value: "1" },
  { label: "Dua", value: "2", disabled: true },
  { label: "Tiga", value: "3" },
];

describe("Select", () => {
  it("merender opsi dari prop options", () => {
    render(<Select aria-label="s" options={options} />);
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Satu", "Dua", "Tiga"]);
    expect(screen.getByRole("option", { name: "Dua" })).toBeDisabled();
  });

  it("merender children <option> bila options tidak diisi", () => {
    render(<Select aria-label="s"><option value="x">X</option></Select>);
    expect(screen.getByRole("option", { name: "X" })).toBeInTheDocument();
  });

  it("memilih opsi memanggil onChange dan onValueChange", async () => {
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(<Select aria-label="s" options={options} onChange={onChange} onValueChange={onValueChange} />);
    await userEvent.selectOptions(screen.getByRole("combobox"), "3");
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith("3");
  });

  it("placeholder adalah opsi disabled yang terpilih di awal", () => {
    render(<Select aria-label="s" options={options} placeholder="Pilih…" />);
    expect(screen.getByRole("option", { name: "Pilih…" })).toBeDisabled();
    expect(screen.getByRole("combobox")).toHaveValue("");
  });

  it("defaultValue menentukan pilihan awal", () => {
    render(<Select aria-label="s" options={options} defaultValue="3" />);
    expect(screen.getByRole("combobox")).toHaveValue("3");
  });

  it("controlled: value mengikuti prop", () => {
    render(<Select aria-label="s" options={options} value="1" onChange={() => {}} />);
    expect(screen.getByRole("combobox")).toHaveValue("1");
  });


  it("label terhubung ke select (getByLabelText)", () => {
    render(<Select label="Kota" options={options} />);
    expect(screen.getByLabelText("Kota")).toBeInTheDocument();
  });

  it("id kustom dipakai untuk label", () => {
    render(<Select id="kota" label="Kota" options={options} />);
    expect(screen.getByLabelText("Kota")).toHaveAttribute("id", "kota");
  });

  it("error menggantikan helperText, ditautkan lewat aria-describedby", () => {
    render(<Select label="Kota" options={options} helperText="Bantuan" error="Wajib" />);
    expect(screen.queryByText("Bantuan")).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Wajib");
    const select = screen.getByLabelText("Kota");
    expect(select).toHaveAttribute("aria-invalid", "true");
    expect(select).toHaveAccessibleDescription("Wajib");
  });

  it("helperText ditautkan lewat aria-describedby", () => {
    render(<Select label="Kota" options={options} helperText="Pilih kota" />);
    expect(screen.getByLabelText("Kota")).toHaveAccessibleDescription("Pilih kota");
  });

  it("tanda wajib dan atribut disabled/required", () => {
    render(<Select label="Kota" options={options} required disabled />);
    expect(screen.getByText("*")).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toBeDisabled();
    expect(screen.getByRole("combobox")).toBeRequired();
  });

  it("meneruskan ref ke elemen select", () => {
    const ref = { current: null as HTMLSelectElement | null };
    render(<Select ref={ref} aria-label="s" options={options} />);
    expect(ref.current).toBeInstanceOf(HTMLSelectElement);
  });
});
