import React from "react";
import styles from "./Checkbox.module.css";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Label teks samping checkbox */
  label?: React.ReactNode;
  /** Deskripsi penjelasan */
  description?: React.ReactNode;
  /** Ukuran checkbox */
  size?: "sm" | "md" | "lg";
  /** Status indeterminate (antara checked dan unchecked) */
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      size = "md",
      indeterminate = false,
      checked: controlledChecked,
      defaultChecked = false,
      onChange,
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    const [uncontrolledChecked, setUncontrolledChecked] = React.useState(defaultChecked);
    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : uncontrolledChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      if (!isControlled) {
        setUncontrolledChecked(e.target.checked);
      }
      onChange?.(e);
    };

    const isBoxActive = isChecked || indeterminate;

    const boxClasses = [
      styles.box,
      styles[size],
      isBoxActive ? styles.checked : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <label className={`${styles.wrapper} ${disabled ? styles.disabled : ""} ${className || ""}`}>
        <input
          ref={ref}
          type="checkbox"
          checked={isChecked}
          onChange={handleChange}
          disabled={disabled}
          style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
          {...props}
        />

        <div className={boxClasses} aria-hidden="true">
          {indeterminate ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          ) : isChecked ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : null}
        </div>

        {(label || description) && (
          <div className={styles.textGroup}>
            {label && <span className={styles.label}>{label}</span>}
            {description && <span className={styles.description}>{description}</span>}
          </div>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
export default Checkbox;
