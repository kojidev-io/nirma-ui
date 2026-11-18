import { fireEvent, render, screen } from "@testing-library/react";
import { Avatar, AvatarGroup } from "./Avatar";

describe("Avatar", () => {
  it("menampilkan gambar dengan alt dari name", () => {
    render(<Avatar src="/a.png" name="Ayu Lestari" />);
    expect(screen.getByRole("img", { name: "Ayu Lestari" })).toHaveAttribute("src", "/a.png");
  });

  it("tanpa src memakai inisial dua kata", () => {
    render(<Avatar name="Ayu Lestari" />);
    expect(screen.getByText("AL")).toBeInTheDocument();
  });

  it("satu kata memakai dua huruf pertama", () => {
    render(<Avatar name="budi" />);
    expect(screen.getByText("BU")).toBeInTheDocument();
  });

  it("gambar gagal dimuat beralih ke inisial", () => {
    render(<Avatar src="/rusak.png" name="Citra Dewi" />);
    fireEvent.error(screen.getByRole("img"));
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("CD")).toBeInTheDocument();
  });

  it("fallback kustom diutamakan", () => {
    render(<Avatar name="Ayu Lestari" fallback="?" />);
    expect(screen.getByText("?")).toBeInTheDocument();
  });

  it("status memberi label aksesibel", () => {
    render(<Avatar name="A" status="online" />);
    expect(screen.getByLabelText("Status: online")).toBeInTheDocument();
  });
});

describe("AvatarGroup", () => {
  const avatars = ["Ayu", "Budi", "Citra", "Dewi"].map((n) => <Avatar key={n} name={n} />);

  it("menampilkan semua avatar tanpa max", () => {
    render(<AvatarGroup>{avatars}</AvatarGroup>);
    expect(screen.getByText("AY")).toBeInTheDocument();
    expect(screen.getByText("DE")).toBeInTheDocument();
    expect(screen.queryByText(/^\+/)).not.toBeInTheDocument();
  });

  it("max membatasi avatar dan menampilkan sisa", () => {
    render(<AvatarGroup max={2}>{avatars}</AvatarGroup>);
    expect(screen.getByText("AY")).toBeInTheDocument();
    expect(screen.getByText("BU")).toBeInTheDocument();
    expect(screen.queryByText("CI")).not.toBeInTheDocument();
    expect(screen.getByText("+2")).toBeInTheDocument();
  });

  it("max sama dengan jumlah avatar tidak menampilkan sisa", () => {
    render(<AvatarGroup max={4}>{avatars}</AvatarGroup>);
    expect(screen.queryByText(/^\+/)).not.toBeInTheDocument();
  });
});
