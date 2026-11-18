import React from "react";
import styles from "./Skeleton.module.css";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Bentuk placeholder */
  shape?: "text" | "rect" | "circle";
  /** Lebar (angka = px, atau string CSS seperti "60%") */
  width?: number | string;
  /** Tinggi (angka = px, atau string CSS); default mengikuti bentuk */
  height?: number | string;
  /** Jumlah baris untuk `shape="text"`; baris terakhir dibuat lebih pendek */
  lines?: number;
  /** Matikan animasi shimmer */
  animated?: boolean;
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ shape = "text", width, height, lines = 1, animated = true, className, style, ...props }, ref) => {
    const cls = (extra?: string) => [styles.skeleton, animated && styles.animated, extra].filter(Boolean).join(" ");

    if (shape === "text" && lines > 1) {
      return (
        <div
          ref={ref}
          aria-hidden="true"
          className={[styles.stack, className].filter(Boolean).join(" ")}
          style={{ width, ...style }}
          {...props}
        >
          {Array.from({ length: lines }).map((_, i) => (
            <span key={i} className={cls(styles.text)} style={{ width: i === lines - 1 ? "60%" : "100%", height }} />
          ))}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={[cls(styles[shape]), className].filter(Boolean).join(" ")}
        style={{ width: shape === "circle" ? width ?? height ?? 40 : width, height: shape === "circle" ? height ?? width ?? 40 : height, ...style }}
        {...props}
      />
    );
  }
);

Skeleton.displayName = "Skeleton";
