import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Carousel } from "./Carousel";

const slides = (n = 3) => Array.from({ length: n }, (_, i) => <div key={i}>Slide {i + 1}</div>);
const track = (c: HTMLElement) => c.querySelector<HTMLElement>('[role="group"]')!.parentElement!;

describe("Carousel", () => {
  it("merender semua slide dengan hanya satu yang tidak aria-hidden", () => {
    const { container } = render(<Carousel>{slides()}</Carousel>);
    const groups = container.querySelectorAll('[aria-roledescription="slide"]');
    expect(groups).toHaveLength(3);
    expect(container.querySelectorAll('[aria-hidden="false"]')).toHaveLength(1);
  });

  it("tombol berikutnya/sebelumnya menggeser track", async () => {
    const { container } = render(<Carousel>{slides()}</Carousel>);
    await userEvent.click(screen.getByLabelText("Berikutnya"));
    expect(track(container).style.transform).toBe("translateX(-100%)");
    await userEvent.click(screen.getByLabelText("Sebelumnya"));
    expect(track(container).style.transform).toBe("translateX(-0%)");
  });

  it("loop=true: dari slide terakhir kembali ke awal", async () => {
    const onIndexChange = vi.fn();
    render(<Carousel defaultIndex={2} onIndexChange={onIndexChange}>{slides()}</Carousel>);
    await userEvent.click(screen.getByLabelText("Berikutnya"));
    expect(onIndexChange).toHaveBeenCalledWith(0);
  });

  it("loop=false: tombol di ujung dinonaktifkan", () => {
    render(<Carousel loop={false}>{slides()}</Carousel>);
    expect(screen.getByLabelText("Sebelumnya")).toBeDisabled();
    expect(screen.getByLabelText("Berikutnya")).toBeEnabled();
  });

  it("klik titik berpindah ke slide tersebut", async () => {
    const onIndexChange = vi.fn();
    render(<Carousel onIndexChange={onIndexChange}>{slides()}</Carousel>);
    await userEvent.click(screen.getByLabelText("Ke slide 3"));
    expect(onIndexChange).toHaveBeenCalledWith(2);
  });

  it("panah keyboard menggerakkan slide", async () => {
    const onIndexChange = vi.fn();
    render(<Carousel onIndexChange={onIndexChange}>{slides()}</Carousel>);
    screen.getByRole("region").focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it("swipe ke kiri maju satu slide", () => {
    const onIndexChange = vi.fn();
    render(<Carousel onIndexChange={onIndexChange}>{slides()}</Carousel>);
    const region = screen.getByRole("region");
    fireEvent.touchStart(region, { touches: [{ clientX: 200 }] });
    fireEvent.touchEnd(region, { changedTouches: [{ clientX: 100 }] });
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it("satu slide: panah dan titik disembunyikan", () => {
    render(<Carousel>{slides(1)}</Carousel>);
    expect(screen.queryByLabelText("Berikutnya")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Ke slide 1")).not.toBeInTheDocument();
  });

  it("arrows=false dan dots=false menyembunyikan kontrol", () => {
    render(<Carousel arrows={false} dots={false}>{slides()}</Carousel>);
    expect(screen.queryByLabelText("Berikutnya")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Ke slide 1")).not.toBeInTheDocument();
  });

  describe("autoPlay", () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it("maju otomatis sesuai interval", () => {
      const onIndexChange = vi.fn();
      render(<Carousel autoPlay={1000} onIndexChange={onIndexChange}>{slides()}</Carousel>);
      act(() => {
        vi.advanceTimersByTime(1000);
      });
      expect(onIndexChange).toHaveBeenCalledWith(1);
    });

    it("berhenti saat hover", () => {
      const onIndexChange = vi.fn();
      render(<Carousel autoPlay={1000} onIndexChange={onIndexChange}>{slides()}</Carousel>);
      fireEvent.mouseEnter(screen.getByRole("region"));
      act(() => {
        vi.advanceTimersByTime(5000);
      });
      expect(onIndexChange).not.toHaveBeenCalled();
    });
  });
});
