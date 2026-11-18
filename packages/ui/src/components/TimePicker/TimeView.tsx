import { useEffect, useRef } from "react";
import styles from "./TimeView.module.css";
import { useMessages } from "../../i18n";

export interface TimeViewProps {
  /** Nilai waktu aktif dalam format "HH:mm" */
  value?: string;
  /** Handler saat nilai waktu berubah */
  onChange?: (time: string) => void;
  /** Format 12 jam (AM/PM) */
  use12Hours?: boolean;
  /** Kelipatan menit yang ditampilkan (1, 5, 10, 15) */
  minuteStep?: number;
  /** Tampilkan tombol pintasan cepat */
  showPresets?: boolean;
  /** Handler saat tombol Selesai diklik */
  onConfirm?: () => void;
  /** Custom class name */
  className?: string;
}

function pad2(num: number): string {
  return String(num).padStart(2, "0");
}

export function parseTimeString(timeStr?: string): { hour: number; minute: number } {
  if (!timeStr) {
    const now = new Date();
    return { hour: now.getHours(), minute: now.getMinutes() };
  }
  const parts = timeStr.split(":");
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  return {
    hour: isNaN(h) ? 12 : Math.min(23, Math.max(0, h)),
    minute: isNaN(m) ? 0 : Math.min(59, Math.max(0, m)),
  };
}

export function TimeView({
  value,
  onChange,
  use12Hours = false,
  minuteStep = 1,
  showPresets = true,
  onConfirm,
  className,
}: TimeViewProps) {
  const msg = useMessages();
  const { hour, minute } = parseTimeString(value);

  const hoursListRef = useRef<HTMLDivElement>(null);
  const minutesListRef = useRef<HTMLDivElement>(null);

  // Auto-scroll selected items into view on mount or value change
  useEffect(() => {
    if (hoursListRef.current) {
      const activeHourEl = hoursListRef.current.querySelector<HTMLElement>(
        `.${styles.timeItemActive}`
      );
      if (activeHourEl) {
        hoursListRef.current.scrollTop =
          activeHourEl.offsetTop - hoursListRef.current.offsetTop - 50;
      }
    }
    if (minutesListRef.current) {
      const activeMinEl = minutesListRef.current.querySelector<HTMLElement>(
        `.${styles.timeItemActive}`
      );
      if (activeMinEl) {
        minutesListRef.current.scrollTop =
          activeMinEl.offsetTop - minutesListRef.current.offsetTop - 50;
      }
    }
  }, [value]);

  const handleHourClick = (newHour: number) => {
    onChange?.(`${pad2(newHour)}:${pad2(minute)}`);
  };

  const handleMinuteClick = (newMinute: number) => {
    onChange?.(`${pad2(hour)}:${pad2(newMinute)}`);
  };

  const handleNowClick = () => {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    onChange?.(`${pad2(h)}:${pad2(m)}`);
  };

  // Generate hours array (0..23 or 1..12)
  const hours = Array.from({ length: 24 }, (_, i) => i);

  // Generate minutes array based on minuteStep
  const minutes = Array.from(
    { length: Math.ceil(60 / minuteStep) },
    (_, i) => i * minuteStep
  );

  const presets = ["09:00", "12:00", "14:00", "17:00", "20:00"];

  const isPm = hour >= 12;
  const display12Hour = hour % 12 === 0 ? 12 : hour % 12;

  const toggleAmPm = () => {
    const nextHour = isPm ? (hour - 12) : (hour + 12);
    onChange?.(`${pad2(nextHour)}:${pad2(minute)}`);
  };

  return (
    <div className={`${styles.timeViewContainer} ${className || ""}`}>
      {/* Digital clock header */}
      <div className={styles.digitalHeader}>
        <span className={styles.timeSegment}>
          {use12Hours ? pad2(display12Hour) : pad2(hour)}
        </span>
        <span className={styles.timeColon}>:</span>
        <span className={styles.timeSegment}>{pad2(minute)}</span>
        {use12Hours && (
          <button
            type="button"
            className={`${styles.ampmBadge} ${styles.timeSegment}`}
            onClick={toggleAmPm}
          >
            {isPm ? "PM" : "AM"}
          </button>
        )}
      </div>

      {/* Side-by-side Columns */}
      <div className={styles.columnsWrapper}>
        {/* Hours */}
        <div className={styles.columnBlock}>
          <div className={styles.columnTitle}>{msg.hour}</div>
          <div className={styles.columnList} ref={hoursListRef}>
            {hours.map((h) => {
              const active = h === hour;
              return (
                <button
                  key={h}
                  type="button"
                  className={`${styles.timeItem} ${active ? styles.timeItemActive : ""}`}
                  onClick={() => handleHourClick(h)}
                >
                  {pad2(h)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minutes */}
        <div className={styles.columnBlock}>
          <div className={styles.columnTitle}>{msg.minute}</div>
          <div className={styles.columnList} ref={minutesListRef}>
            {minutes.map((m) => {
              const active = m === minute;
              return (
                <button
                  key={m}
                  type="button"
                  className={`${styles.timeItem} ${active ? styles.timeItemActive : ""}`}
                  onClick={() => handleMinuteClick(m)}
                >
                  {pad2(m)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Presets */}
      {showPresets && (
        <div className={styles.presetsSection}>
          <button
            type="button"
            className={styles.presetChip}
            onClick={handleNowClick}
          >
            {msg.now}
          </button>
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              className={styles.presetChip}
              onClick={() => onChange?.(p)}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Footer Actions */}
      <div className={styles.footerActions}>
        <button
          type="button"
          className={styles.nowBtn}
          onClick={handleNowClick}
        >
          {msg.currentTime}
        </button>
        {onConfirm && (
          <button
            type="button"
            className={styles.confirmBtn}
            onClick={onConfirm}
          >
            {msg.select}
          </button>
        )}
      </div>
    </div>
  );
}

export default TimeView;
