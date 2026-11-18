import { act, render, screen } from "@testing-library/react";
import { Countdown } from "./Countdown";

const NOW = new Date("2026-01-01T00:00:00Z").getTime();

describe("Countdown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
  });
  afterEach(() => vi.useRealTimers());

  const text = () => screen.getByRole("timer").textContent;

  it("menampilkan hari, jam, menit, detik dengan padding nol", () => {
    render(<Countdown to={NOW + (2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000} />);
    expect(text()).toBe("02Hari:03Jam:04Menit:05Detik");
  });

  it("berkurang tiap detik", () => {
    render(<Countdown to={NOW + 10_000} />);
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(text()).toContain("07Detik");
  });

  it("showDays=false melipat hari ke jam", () => {
    render(<Countdown to={NOW + 2 * 86400 * 1000} showDays={false} />);
    expect(text()).toBe("48Jam:00Menit:00Detik");
  });

  it("memanggil onComplete tepat sekali dan berhenti di nol", () => {
    const onComplete = vi.fn();
    render(<Countdown to={NOW + 2000} onComplete={onComplete} />);
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(text()).toContain("00Detik");
  });

  it("target yang sudah lewat langsung selesai", () => {
    const onComplete = vi.fn();
    render(<Countdown to={NOW - 1000} onComplete={onComplete} />);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it("aria-label membacakan sisa waktu", () => {
    render(<Countdown to={NOW + 61_000} showDays={false} />);
    expect(screen.getByRole("timer")).toHaveAttribute("aria-label", "0 Jam 1 Menit 1 Detik");
  });

  it("label kustom dipakai", () => {
    render(<Countdown to={NOW + 1000} labels={{ days: "D", hours: "H", minutes: "M", seconds: "S" }} />);
    expect(text()).toBe("00D:00H:00M:01S");
  });
});
