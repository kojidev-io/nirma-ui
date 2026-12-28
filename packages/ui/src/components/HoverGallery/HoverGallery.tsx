import React from "react";
import { useControllable } from "../../hooks/useControllable";
import { useMessages } from "../../i18n";
import styles from "./HoverGallery.module.css";

export interface HoverGalleryImage {
  src: string;
  alt: string;
}

export interface HoverGalleryProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  /** Gambar; posisi kursor dari kiri ke kanan memilih gambar */
  images: HoverGalleryImage[];
  /** Indeks gambar aktif (terkontrol) */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Rasio lebar:tinggi bingkai */
  aspectRatio?: number;
}

export const HoverGallery = React.forwardRef<HTMLDivElement, HoverGalleryProps>(
  ({ images, index, defaultIndex = 0, onIndexChange, aspectRatio = 4 / 3, className, style, ...props }, ref) => {
    const msg = useMessages();
    const [current, setCurrent] = useControllable(index, defaultIndex, onIndexChange);
    const count = images.length;
    const active = Math.min(Math.max(current, 0), Math.max(count - 1, 0));
    const go = (next: number) => {
      const safe = Math.min(Math.max(next, 0), count - 1);
      if (count && safe !== active) setCurrent(safe);
    };
    const pick = (e: React.PointerEvent<HTMLDivElement>) => {
      const box = e.currentTarget.getBoundingClientRect();
      if (box.width) go(Math.floor(((e.clientX - box.left) / box.width) * count));
    };

    return (
      <div
        ref={ref}
        role="group"
        aria-label={msg.gallery}
        tabIndex={0}
        className={[styles.gallery, className].filter(Boolean).join(" ")}
        style={{ aspectRatio, ...style }}
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={(e) => {
          // Di layar sentuh pilihan dipertahankan; hanya mouse yang kembali ke awal.
          if (e.pointerType === "mouse") go(defaultIndex);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
          if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
        }}
        {...props}
      >
        {images.map((image, i) => (
          <img key={i} src={image.src} alt={i === active ? image.alt : ""} aria-hidden={i !== active} draggable={false} className={`${styles.image} ${i === active ? styles.active : ""}`} />
        ))}
        {count > 1 && (
          <span className={styles.marks} aria-hidden="true">
            {images.map((_, i) => (
              <span key={i} className={`${styles.mark} ${i === active ? styles.markActive : ""}`} />
            ))}
          </span>
        )}
        <span className={styles.status} aria-live="polite">{count ? msg.nOfM(active + 1, count) : ""}</span>
      </div>
    );
  }
);
HoverGallery.displayName = "HoverGallery";
