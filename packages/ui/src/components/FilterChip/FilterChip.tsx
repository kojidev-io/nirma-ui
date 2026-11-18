import React from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./FilterChip.module.css";
import { useMessages } from "../../i18n";

export interface FilterChipProps {
  /** Label teks chip */
  label: React.ReactNode;
  /** Status filter aktif */
  active?: boolean;
  /** Status awal untuk mode uncontrolled */
  defaultActive?: boolean;
  /** Dipanggil saat status aktif berubah akibat klik */
  onChange?: (active: boolean) => void;
  /** Jumlah data / counter pada chip */
  count?: number;
  /** Ikon sisi kiri */
  icon?: React.ReactNode;
  /** Ukuran chip */
  size?: "sm" | "md" | "lg";
  /** Handler saat chip di-klik/toggle */
  onClick?: () => void;
  /** Handler saat tombol hapus (X) diklik */
  onClear?: (e: React.MouseEvent) => void;
  /** Nonaktifkan chip */
  disabled?: boolean;
  /** Custom class */
  className?: string;
}

export const FilterChip = React.forwardRef<HTMLButtonElement, FilterChipProps>(
  (
    {
      label,
      active: activeProp,
      defaultActive = false,
      onChange,
      count,
      icon,
      size = "md",
      onClick,
      onClear,
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    const msg = useMessages();
    const [active, setActive] = useControllable<boolean>(activeProp, defaultActive, onChange);

    const chipClasses = [
      styles.chip,
      styles[size],
      active ? styles.active : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        type="button"
        className={chipClasses}
        onClick={() => {
          setActive(!active);
          onClick?.();
        }}
        disabled={disabled}
        aria-pressed={active}
        {...props}
      >
        {icon && <span className={styles.iconSlot}>{icon}</span>}
        <span>{label}</span>

        {count !== undefined && (
          <span className={styles.countBadge}>{count}</span>
        )}

        {active && onClear && (
          <span
            role="button"
            className={styles.clearBtn}
            onClick={(e) => {
              e.stopPropagation();
              onClear(e);
            }}
            aria-label={msg.removeFilter}
            title={msg.removeFilter}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </span>
        )}
      </button>
    );
  }
);

FilterChip.displayName = "FilterChip";
export default FilterChip;
