import { render, screen } from "@testing-library/react";
import { Field, Fieldset } from "./Field";

describe("Field", () => {
  it("menghubungkan label ke kontrol lewat id otomatis", () => {
    render(
      <Field label="Nama">
        <input />
      </Field>
    );
    expect(screen.getByLabelText("Nama")).toBeInTheDocument();
  });

  it("deskripsi menjadi aria-describedby; error menggantikannya dan menandai aria-invalid", () => {
    const { rerender } = render(
      <Field label="Email" description="Tidak dibagikan">
        <input />
      </Field>
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("Tidak dibagikan");
    expect(input).not.toHaveAttribute("aria-invalid");
    rerender(
      <Field label="Email" description="Tidak dibagikan" error="Format salah">
        <input />
      </Field>
    );
    expect(screen.getByLabelText("Email")).toHaveAccessibleDescription("Format salah");
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Format salah");
    expect(screen.queryByText("Tidak dibagikan")).not.toBeInTheDocument();
  });

  it("required menambah tanda bintang dan aria-required", () => {
    render(
      <Field label="Nama" required>
        <input />
      </Field>
    );
    expect(screen.getByLabelText(/Nama/)).toHaveAttribute("aria-required", "true");
  });

  it("children fungsi menerima props aksesibilitas", () => {
    render(
      <Field label="Cari" htmlFor="cari-id">
        {(c) => <input {...c} data-testid="x" />}
      </Field>
    );
    expect(screen.getByTestId("x")).toHaveAttribute("id", "cari-id");
    expect(screen.getByLabelText("Cari")).toBe(screen.getByTestId("x"));
  });

  it("id milik anak dihormati", () => {
    render(
      <Field label="Kota">
        <input id="kota" />
      </Field>
    );
    expect(screen.getByLabelText("Kota")).toHaveAttribute("id", "kota");
  });
});

describe("Fieldset", () => {
  it("memakai legend sebagai nama grup dan menghubungkan deskripsi/error", () => {
    render(
      <Fieldset legend="Alamat" description="Untuk pengiriman" error="Wajib diisi">
        <input aria-label="Jalan" />
      </Fieldset>
    );
    const group = screen.getByRole("group", { name: "Alamat" });
    expect(group).toHaveAccessibleDescription("Untuk pengiriman Wajib diisi");
  });
});
