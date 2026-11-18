import React, { useCallback, useEffect, useRef, useState } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Carousel.module.css";
import { useMessages } from "../../i18n";

export interface CarouselProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  /** Slide; setiap child menjadi satu slide */
  children: React.ReactNode;
  /** Indeks slide aktif (terkontrol) */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Putar otomatis; isi dengan jeda dalam ms (0 = mati) */
  autoPlay?: number;
  /** Kembali ke awal setelah slide terakhir */
  loop?: boolean;
  /** Tombol sebelumnya / berikutnya */
  arrows?: boolean;
  /** Indikator titik */
  dots?: boolean;
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  ({ children, index, defaultIndex = 0, onIndexChange, autoPlay = 0, loop = true, arrows = true, dots = true, className, ...props }, ref) => {
    const msg = useMessages();
    const slides = React.Children.toArray(children);
    const count = slides.length;
    const [current, setCurrent] = useControllable(index, defaultIndex, onIndexChange);
    const [paused, setPaused] = useState(false);
    const touchX = useRef<number | null>(null);

    const go = useCallback(
      (next: number) => {
        if (count === 0) return;
        if (next < 0) next = loop ? count - 1 : 0;
        else if (next >= count) next = loop ? 0 : count - 1;
        if (next !== current) setCurrent(next);
      },
      [count, loop, current, setCurrent]
    );

    useEffect(() => {
      if (!autoPlay || paused || count < 2) return;
      const id = setTimeout(() => go(current + 1), autoPlay);
      return () => clearTimeout(id);
    }, [autoPlay, paused, count, current, go]);

    const safe = Math.min(Math.max(current, 0), Math.max(count - 1, 0));

    return (
      <div
        ref={ref}
        role="region"
        aria-roledescription="carousel"
        tabIndex={0}
        className={[styles.carousel, className].filter(Boolean).join(" ")}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); go(safe - 1); }
          if (e.key === "ArrowRight") { e.preventDefault(); go(safe + 1); }
        }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) go(safe + (dx < 0 ? 1 : -1));
        }}
        {...props}
      >
        <div className={styles.viewport}>
          <div className={styles.track} style={{ transform: `translateX(-${safe * 100}%)` }}>
            {slides.map((slide, i) => (
              <div
                key={i}
                role="group"
                aria-roledescription="slide"
                aria-label={msg.nOfM(i + 1, count)}
                aria-hidden={i !== safe}
                className={styles.slide}
              >
                {slide}
              </div>
            ))}
          </div>
        </div>

        {arrows && count > 1 && (
          <>
            <button type="button" aria-label={msg.previous} className={`${styles.arrow} ${styles.prev}`} disabled={!loop && safe === 0} onClick={() => go(safe - 1)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            </button>
            <button type="button" aria-label={msg.next} className={`${styles.arrow} ${styles.next}`} disabled={!loop && safe === count - 1} onClick={() => go(safe + 1)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
            </button>
          </>
        )}

        {dots && count > 1 && (
          <div className={styles.dots}>
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={msg.goToSlide(i + 1)}
                aria-current={i === safe}
                className={`${styles.dot} ${i === safe ? styles.dotActive : ""}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);
Carousel.displayName = "Carousel";
