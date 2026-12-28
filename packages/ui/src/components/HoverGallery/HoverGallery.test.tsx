import { fireEvent, render, screen } from "@testing-library/react";
import { HoverGallery } from "./HoverGallery";

const images = [1, 2, 3, 4].map((n) => ({ src: `/${n}.jpg`, alt: `Foto ${n}` }));
const setup = () => {
  render(<HoverGallery images={images} />);
  const el = screen.getByRole("group", { name: "Galeri gambar" });
  el.getBoundingClientRect = () => ({ left: 0, width: 400 }) as DOMRect;
  return el;
};

describe("HoverGallery", () => {
  it("memilih gambar dari posisi kursor dan kembali saat mouse keluar", () => {
    const el = setup();
    fireEvent.pointerMove(el, { clientX: 250, pointerType: "mouse" });
    expect(screen.getByRole("img", { name: "Foto 3" })).toBeInTheDocument();
    fireEvent.pointerLeave(el, { pointerType: "mouse" });
    expect(screen.getByRole("img", { name: "Foto 1" })).toBeInTheDocument();
  });

  it("bisa dipindah dengan panah dan berhenti di ujung", () => {
    const el = setup();
    fireEvent.keyDown(el, { key: "ArrowLeft" });
    expect(screen.getByRole("img", { name: "Foto 1" })).toBeInTheDocument();
    fireEvent.keyDown(el, { key: "ArrowRight" });
    expect(screen.getByRole("img", { name: "Foto 2" })).toBeInTheDocument();
  });
});
