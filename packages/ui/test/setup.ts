import "@testing-library/jest-dom/vitest";

// happy-dom belum mengimplementasikan scrollIntoView.
if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = () => {};
}
