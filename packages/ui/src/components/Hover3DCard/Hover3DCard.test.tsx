import { fireEvent, render } from "@testing-library/react";
import { Hover3DCard } from "./Hover3DCard";

const box = { left: 0, top: 0, width: 200, height: 100 } as DOMRect;
const setup = (props = {}) => {
  const { container } = render(<Hover3DCard maxTilt={10} {...props}>Kartu</Hover3DCard>);
  const el = container.firstElementChild as HTMLElement;
  el.getBoundingClientRect = () => box;
  return el;
};

describe("Hover3DCard", () => {
  it("miring mengikuti mouse lalu kembali datar", () => {
    const el = setup();
    fireEvent.pointerMove(el, { clientX: 200, clientY: 0, pointerType: "mouse" });
    expect(el.style.getPropertyValue("--tilt-x")).toBe("10deg");
    expect(el.style.getPropertyValue("--tilt-y")).toBe("10deg");
    fireEvent.pointerLeave(el);
    expect(el.style.getPropertyValue("--tilt-y")).toBe("0deg");
  });

  it("diam saat disabled", () => {
    const el = setup({ disabled: true });
    fireEvent.pointerMove(el, { clientX: 200, clientY: 0, pointerType: "mouse" });
    expect(el.style.getPropertyValue("--tilt-x")).toBe("");
  });
});
