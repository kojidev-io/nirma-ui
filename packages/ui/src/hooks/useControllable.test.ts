import { act, renderHook } from "@testing-library/react";
import { useControllable } from "./useControllable";

describe("useControllable", () => {
  it("tidak terkontrol: memakai defaultValue lalu menyimpan perubahan", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useControllable<number>(undefined, 1, onChange));
    expect(result.current[0]).toBe(1);
    act(() => result.current[1](5));
    expect(result.current[0]).toBe(5);
    expect(onChange).toHaveBeenCalledWith(5);
  });

  it("terkontrol: nilai mengikuti prop dan tidak berubah sendiri", () => {
    const onChange = vi.fn();
    const { result, rerender } = renderHook(({ v }) => useControllable<number>(v, 0, onChange), { initialProps: { v: 3 } });
    act(() => result.current[1](9));
    expect(result.current[0]).toBe(3);
    expect(onChange).toHaveBeenCalledWith(9);
    rerender({ v: 9 });
    expect(result.current[0]).toBe(9);
  });

  it("setter stabil antar render dan memakai onChange terbaru", () => {
    const first = vi.fn();
    const second = vi.fn();
    const { result, rerender } = renderHook(({ cb }) => useControllable<number>(undefined, 0, cb), { initialProps: { cb: first } });
    const setter = result.current[1];
    rerender({ cb: second });
    expect(result.current[1]).toBe(setter);
    act(() => setter(1));
    expect(second).toHaveBeenCalledWith(1);
    expect(first).not.toHaveBeenCalled();
  });
});
