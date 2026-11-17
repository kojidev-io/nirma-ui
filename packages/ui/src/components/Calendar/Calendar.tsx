import { useState, useMemo } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Calendar.module.css";

export interface DateRangeValue {
  startDate: string;
  endDate: string;
}

export interface CalendarProps {
  /** Mode kalender: pemilihan tanggal tunggal atau rentang */
  mode?: "single" | "range";
  /** Nilai tanggal terpilih (YYYY-MM-DD) untuk mode single */
  value?: string;
  /** Nilai awal untuk mode single (uncontrolled) */
  defaultValue?: string;
  /** Handler saat tanggal dipilih pada mode single */
  onChange?: (date: string) => void;
  /** Nilai rentang aktif untuk mode range */
  rangeValue?: DateRangeValue;
  /** Nilai awal untuk mode range (uncontrolled) */
  defaultRangeValue?: DateRangeValue;
  /** Handler saat rentang tanggal berubah pada mode range */
  onRangeChange?: (range: DateRangeValue) => void;
  /** Batas tanggal minimal (YYYY-MM-DD) */
  minDate?: string;
  /** Batas tanggal maksimal (YYYY-MM-DD) */
  maxDate?: string;
  /** Tampilkan tombol hari ini di bagian bawah */
  showTodayButton?: boolean;
  /** Tampilkan tombol hapus / reset */
  showClearButton?: boolean;
  /** Hari pertama dalam seminggu: 0 = Minggu, 1 = Senin */
  firstDayOfWeek?: 0 | 1;
  /** Fungsi kustom untuk menonaktifkan tanggal tertentu (mis. akhir pekan, hari libur) */
  isDateDisabled?: (date: string) => boolean;
  /** Handler saat tombol hapus diklik */
  onClear?: () => void;
  /** Custom class name */
  className?: string;
}

const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Ags",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];

const WEEKDAYS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function pad2(num: number): string {
  return String(num).padStart(2, "0");
}

export function formatDateStr(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function parseDateStr(str?: string): Date | null {
  if (!str) return null;
  const parts = str.split("-");
  if (parts.length !== 3) return null;
  const y = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  if (isNaN(y) || isNaN(m) || isNaN(d)) return null;
  return new Date(y, m, d);
}

export function Calendar({
  mode = "single",
  value: valueProp,
  defaultValue = "",
  onChange,
  rangeValue: rangeValueProp,
  defaultRangeValue = { startDate: "", endDate: "" },
  onRangeChange,
  minDate,
  maxDate,
  showTodayButton = true,
  showClearButton = false,
  firstDayOfWeek = 0,
  isDateDisabled: isDateDisabledProp,
  onClear,
  className,
}: CalendarProps) {
  const [value, setValue] = useControllable<string>(valueProp, defaultValue, onChange);
  const [rangeValue, setRangeValue] = useControllable<DateRangeValue>(rangeValueProp, defaultRangeValue, onRangeChange);

  // Determine initial view year & month from value or today
  const initialDate = useMemo(() => {
    if (mode === "single" && value) {
      const parsed = parseDateStr(value);
      if (parsed) return parsed;
    }
    if (mode === "range" && rangeValue?.startDate) {
      const parsed = parseDateStr(rangeValue.startDate);
      if (parsed) return parsed;
    }
    return new Date();
  }, [value, rangeValue, mode]);

  const [viewYear, setViewYear] = useState<number>(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(initialDate.getMonth());
  const [viewMode, setViewMode] = useState<"days" | "months" | "years">("days");
  const [yearPageStart, setYearPageStart] = useState<number>(() => Math.floor(initialDate.getFullYear() / 12) * 12);
  const [hoveredDate, setHoveredDate] = useState<string | null>(null);

  const todayStr = useMemo(() => formatDateStr(new Date()), []);

  const handlePrevMonth = () => {
    if (viewMode === "days") {
      if (viewMonth === 0) {
        setViewMonth(11);
        setViewYear((y) => y - 1);
      } else {
        setViewMonth((m) => m - 1);
      }
    } else if (viewMode === "years") {
      setYearPageStart((y) => y - 12);
    }
  };

  const handleNextMonth = () => {
    if (viewMode === "days") {
      if (viewMonth === 11) {
        setViewMonth(0);
        setViewYear((y) => y + 1);
      } else {
        setViewMonth((m) => m + 1);
      }
    } else if (viewMode === "years") {
      setYearPageStart((y) => y + 12);
    }
  };

  const toggleViewMode = () => {
    if (viewMode === "days") {
      setViewMode("months");
    } else if (viewMode === "months") {
      setViewMode("years");
    } else {
      setViewMode("days");
    }
  };

  const handleSelectMonth = (monthIdx: number) => {
    setViewMonth(monthIdx);
    setViewMode("days");
  };

  const handleSelectYear = (year: number) => {
    setViewYear(year);
    setViewMode("months");
  };

  const handleTodayClick = () => {
    const today = new Date();
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setViewMode("days");
    if (mode === "single") {
      setValue(todayStr);
    }
  };

  const isDateDisabled = (dateStr: string) => {
    if (minDate && dateStr < minDate) return true;
    if (maxDate && dateStr > maxDate) return true;
    if (isDateDisabledProp?.(dateStr)) return true;
    return false;
  };

  const handleDayClick = (dateStr: string) => {
    if (isDateDisabled(dateStr)) return;

    if (mode === "single") {
      setValue(dateStr);
    } else if (mode === "range") {
      const currentStart = rangeValue?.startDate;
      const currentEnd = rangeValue?.endDate;

      if (!currentStart || (currentStart && currentEnd)) {
        // Start new range
        setRangeValue({ startDate: dateStr, endDate: "" });
      } else {
        // Complete the range
        if (dateStr < currentStart) {
          setRangeValue({ startDate: dateStr, endDate: currentStart });
        } else {
          setRangeValue({ startDate: currentStart, endDate: dateStr });
        }
      }
    }
  };

  // Generate 42 calendar grid cells
  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const dayOfWeek = (firstDay.getDay() - firstDayOfWeek + 7) % 7;
    const daysInCurrentMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

    const cells: { dateStr: string; dayNum: number; isOutside: boolean }[] = [];

    // Prev month days
    for (let i = dayOfWeek - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      const prevDate = new Date(viewYear, viewMonth - 1, dayNum);
      cells.push({
        dateStr: formatDateStr(prevDate),
        dayNum,
        isOutside: true,
      });
    }

    // Current month days
    for (let d = 1; d <= daysInCurrentMonth; d++) {
      const currDate = new Date(viewYear, viewMonth, d);
      cells.push({
        dateStr: formatDateStr(currDate),
        dayNum: d,
        isOutside: false,
      });
    }

    // Next month days to reach 42 or multiple of 7
    const remaining = (7 - (cells.length % 7)) % 7;
    const targetLength = cells.length + remaining < 35 ? 35 : cells.length + remaining;
    const needed = targetLength - cells.length;

    for (let d = 1; d <= needed; d++) {
      const nextDate = new Date(viewYear, viewMonth + 1, d);
      cells.push({
        dateStr: formatDateStr(nextDate),
        dayNum: d,
        isOutside: true,
      });
    }

    return cells;
  }, [viewYear, viewMonth, firstDayOfWeek]);

  return (
    <div className={`${styles.calendarContainer} ${className || ""}`}>
      {/* Header */}
      <div className={styles.calendarHeader}>
        <button
          type="button"
          className={styles.navBtn}
          onClick={handlePrevMonth}
          aria-label="Bulan sebelumnya"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          type="button"
          className={styles.monthYearBtn}
          onClick={toggleViewMode}
        >
          <span>
            {viewMode === "days" && `${MONTH_NAMES[viewMonth]} ${viewYear}`}
            {viewMode === "months" && `${viewYear}`}
            {viewMode === "years" && `${yearPageStart} - ${yearPageStart + 11}`}
          </span>
          <span className={`${styles.chevronIcon} ${viewMode !== "days" ? styles.chevronIconRotated : ""}`}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        <button
          type="button"
          className={styles.navBtn}
          onClick={handleNextMonth}
          aria-label="Bulan berikutnya"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Main Days View */}
      {viewMode === "days" && (
        <>
          <div className={styles.weekdaysGrid}>
            {[...WEEKDAYS.slice(firstDayOfWeek), ...WEEKDAYS.slice(0, firstDayOfWeek)].map((wd) => (
              <span key={wd} className={styles.weekdayHeader}>
                {wd}
              </span>
            ))}
          </div>

          <div className={styles.daysGrid}>
            {calendarCells.map((cell) => {
              const disabled = isDateDisabled(cell.dateStr);
              const isToday = cell.dateStr === todayStr;

              let isSelected = false;
              let isRangeStart = false;
              let isRangeEnd = false;
              let isRangeBetween = false;
              let isRangePreview = false;

              if (mode === "single") {
                isSelected = cell.dateStr === value;
              } else if (mode === "range" && rangeValue) {
                const s = rangeValue.startDate;
                const e = rangeValue.endDate;
                isRangeStart = cell.dateStr === s;
                isRangeEnd = cell.dateStr === e;
                if (s && e) {
                  isRangeBetween = cell.dateStr > s && cell.dateStr < e;
                } else if (s && !e && hoveredDate) {
                  const min = s < hoveredDate ? s : hoveredDate;
                  const max = s < hoveredDate ? hoveredDate : s;
                  isRangePreview = cell.dateStr > min && cell.dateStr < max;
                }
              }

              const cellClasses = [
                styles.dayCell,
                cell.isOutside ? styles.outsideMonth : "",
                isToday ? styles.isToday : "",
                isSelected ? styles.selected : "",
                isRangeStart ? `${styles.rangeBoundary} ${styles.rangeStart}` : "",
                isRangeEnd ? `${styles.rangeBoundary} ${styles.rangeEnd}` : "",
                isRangeBetween ? styles.rangeBetween : "",
                isRangePreview ? styles.rangeHoverPreview : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  className={cellClasses}
                  disabled={disabled}
                  onClick={() => handleDayClick(cell.dateStr)}
                  onMouseEnter={() => setHoveredDate(cell.dateStr)}
                  onMouseLeave={() => setHoveredDate(null)}
                >
                  {cell.dayNum}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* Months Quick Select View */}
      {viewMode === "months" && (
        <div className={styles.monthPickerGrid}>
          {MONTH_SHORT.map((mName, idx) => (
            <button
              key={mName}
              type="button"
              className={`${styles.viewSelectorCell} ${idx === viewMonth ? styles.viewSelectorCellActive : ""}`}
              onClick={() => handleSelectMonth(idx)}
            >
              {mName}
            </button>
          ))}
        </div>
      )}

      {/* Years Quick Select View */}
      {viewMode === "years" && (
        <div className={styles.yearPickerGrid}>
          {Array.from({ length: 12 }, (_, i) => yearPageStart + i).map((yr) => (
            <button
              key={yr}
              type="button"
              className={`${styles.viewSelectorCell} ${yr === viewYear ? styles.viewSelectorCellActive : ""}`}
              onClick={() => handleSelectYear(yr)}
            >
              {yr}
            </button>
          ))}
        </div>
      )}

      {/* Footer */}
      {(showTodayButton || showClearButton) && (
        <div className={styles.calendarFooter}>
          {showTodayButton && (
            <button
              type="button"
              className={styles.todayBtn}
              onClick={handleTodayClick}
            >
              Hari Ini
            </button>
          )}

          {showClearButton && onClear && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={onClear}
            >
              Reset
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default Calendar;
