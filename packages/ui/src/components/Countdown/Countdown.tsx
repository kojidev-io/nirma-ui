import React, { useEffect, useRef, useState } from "react";
import styles from "./Countdown.module.css";
import { useMessages } from "../../i18n";

export interface CountdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Waktu target (Date, timestamp ms, atau string ISO) */
  to: Date | number | string;
  /** Dipanggil sekali saat hitung mundur mencapai nol */
  onComplete?: () => void;
  /** Tampilkan segmen hari */
  showDays?: boolean;
  /** Label setiap segmen */
  labels?: { days: string; hours: string; minutes: string; seconds: string };
  size?: "sm" | "md" | "lg";
}

const pad = (n: number) => String(n).padStart(2, "0");

export const Countdown = React.forwardRef<HTMLDivElement, CountdownProps>(
  ({ to, onComplete, showDays = true, labels: labelsProp, size = "md", className, ...props }, ref) => {
    const msg = useMessages();
    const labels = labelsProp ?? { days: msg.days, hours: msg.hours, minutes: msg.minutes, seconds: msg.seconds };
    const target = new Date(to).getTime();
    const [now, setNow] = useState(() => Date.now());
    const done = useRef(false);
    const completeRef = useRef(onComplete);
    completeRef.current = onComplete;

    useEffect(() => {
      done.current = false;
      setNow(Date.now());
      const id = setInterval(() => setNow(Date.now()), 1000);
      return () => clearInterval(id);
    }, [target]);

    const remaining = Math.max(0, target - now);

    useEffect(() => {
      if (remaining === 0 && !Number.isNaN(target) && !done.current) {
        done.current = true;
        completeRef.current?.();
      }
    }, [remaining, target]);

    const total = Math.floor(remaining / 1000);
    const days = Math.floor(total / 86400);
    const hours = Math.floor((total % 86400) / 3600) + (showDays ? 0 : days * 24);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;

    const segments = [
      ...(showDays ? [{ key: "days", value: days, label: labels.days }] : []),
      { key: "hours", value: hours, label: labels.hours },
      { key: "minutes", value: minutes, label: labels.minutes },
      { key: "seconds", value: seconds, label: labels.seconds },
    ];

    return (
      <div
        ref={ref}
        role="timer"
        aria-label={segments.map((s) => `${s.value} ${s.label}`).join(" ")}
        className={[styles.countdown, styles[size], className].filter(Boolean).join(" ")}
        {...props}
      >
        {segments.map((s, i) => (
          <React.Fragment key={s.key}>
            {i > 0 && <span className={styles.sep} aria-hidden="true">:</span>}
            <div className={styles.segment} aria-hidden="true">
              <span className={styles.value}>{pad(s.value)}</span>
              <span className={styles.label}>{s.label}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
    );
  }
);
Countdown.displayName = "Countdown";
