import React from "react";
import styles from "./Switch.module.css";

export interface SwitchProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "size" | "onChange" | "checked" | "defaultChecked" | "type" | "className"
  > {
  /** Label teks samping toggle switch */
  label?: string;
  /** Deskripsi keterangan pelengkap */
  description?: string;
  /** Ukuran switch */
  size?: "sm" | "md" | "lg";
  /** Posisi label relatif terhadap toggle */
  labelPosition?: "left" | "right";
  /** Status aktif (terkontrol) */
  checked?: boolean;
  /** Status aktif awal (tidak terkontrol) */
  defaultChecked?: boolean;
  /** Handler saat status toggle berubah */
  onChange?: (checked: boolean) => void;
  /** Nonaktifkan interaksi */
  disabled?: boolean;
  /** Nama atribut input */
  name?: string;
  /** Custom class name */
  className?: string;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      label,
      description,
      size = "md",
      labelPosition = "right",
      checked: controlledChecked,
      defaultChecked = false,
      onChange,
      disabled = false,
      name,
      className,
      required,
      ...props
    },
    ref
  ) => {
    const [uncontrolledChecked, setUncontrolledChecked] = React.useState(defaultChecked);
    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : uncontrolledChecked;

    const handleToggle = () => {
      if (disabled) return;
      const nextChecked = !isChecked;
      if (!isControlled) {
        setUncontrolledChecked(nextChecked);
      }
      onChange?.(nextChecked);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleToggle();
      }
    };

    const switchClasses = [
      styles.switch,
      styles[size],
      isChecked ? styles.checked : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      // Klik pada label diteruskan browser ke <input> di dalamnya; perubahan ditangani di
      // onChange input agar tidak terpanggil dua kali (label + input).
      <label
        className={`${styles.wrapper} ${labelPosition === "left" ? styles.labelLeft : ""} ${disabled ? styles.disabled : ""} ${className || ""}`}
      >
        <input
          ref={ref}
          type="checkbox"
          name={name}
          checked={isChecked}
          onChange={handleToggle}
          disabled={disabled}
          required={required}
          style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
          {...props}
        />

        <div
          role="switch"
          aria-checked={isChecked}
          tabIndex={disabled ? -1 : 0}
          onKeyDown={handleKeyDown}
          className={switchClasses}
        >
          <span className={styles.thumb} />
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

Switch.displayName = "Switch";
export default Switch;
