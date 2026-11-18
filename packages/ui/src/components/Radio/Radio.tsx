import React, { createContext, useContext } from "react";
import styles from "./Radio.module.css";

interface RadioGroupContextType {
  name?: string;
  value?: string;
  onChange?: (val: string) => void;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "card";
  disabled?: boolean;
  required?: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextType | null>(null);

export interface RadioGroupProps {
  /** Nilai yang dipilih */
  value?: string;
  /** Nilai default awal */
  defaultValue?: string;
  /** Handler saat opsi berubah */
  onChange?: (value: string) => void;
  /** Nama atribut radio input */
  name?: string;
  /** Orientasi susunan */
  orientation?: "vertical" | "horizontal";
  /** Varian tampilan: default atau kartu interaktif */
  variant?: "default" | "card";
  /** Ukuran radio button */
  size?: "sm" | "md" | "lg";
  /** Nonaktifkan semua opsi */
  disabled?: boolean;
  /** Tandai grup wajib dipilih (untuk validasi form native) */
  required?: boolean;
  /** Label aksesibel untuk grup */
  "aria-label"?: string;
  /** ID elemen yang melabeli grup */
  "aria-labelledby"?: string;
  /** Child items */
  children: React.ReactNode;
  /** Class tambahan */
  className?: string;
}

export function RadioGroup({
  value: controlledValue,
  defaultValue,
  onChange,
  name,
  orientation = "vertical",
  variant = "default",
  size = "md",
  disabled = false,
  required = false,
  children,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: RadioGroupProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue || "");
  const isControlled = controlledValue !== undefined;
  const activeValue = isControlled ? controlledValue : uncontrolledValue;

  const handleChange = (val: string) => {
    if (disabled) return;
    if (!isControlled) {
      setUncontrolledValue(val);
    }
    onChange?.(val);
  };

  const groupClasses = [
    styles.group,
    styles[orientation],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <RadioGroupContext.Provider
      value={{
        name,
        value: activeValue,
        onChange: handleChange,
        size,
        variant,
        disabled,
        required,
      }}
    >
      <div
        role="radiogroup"
        aria-required={required || undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className={groupClasses}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export interface RadioProps {
  /** Nilai opsi radio */
  value: string;
  /** Label teks */
  label?: React.ReactNode;
  /** Keterangan pelengkap */
  description?: React.ReactNode;
  /** Nonaktifkan opsi ini */
  disabled?: boolean;
  /** Custom class */
  className?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ value, label, description, disabled = false, className }, ref) => {
    const ctx = useContext(RadioGroupContext);
    const isChecked = ctx ? ctx.value === value : false;
    const isDisabled = disabled || (ctx ? ctx.disabled : false);
    const size = ctx?.size || "md";
    const variant = ctx?.variant || "default";

    const handleClick = () => {
      if (isDisabled) return;
      ctx?.onChange?.(value);
    };

    const itemClasses = [
      styles.radioItem,
      styles[size],
      variant === "card" ? styles.cardVariant : "",
      variant === "card" && isChecked ? styles.cardVariantActive : "",
      isDisabled ? styles.disabled : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      // Klik label diteruskan ke <input>; ditangani di onChange agar tidak terpanggil dua kali.
      <label className={itemClasses}>
        <input
          ref={ref}
          type="radio"
          name={ctx?.name}
          value={value}
          checked={isChecked}
          required={ctx?.required}
          onChange={handleClick}
          disabled={isDisabled}
          style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        />

        <div className={`${styles.circle} ${isChecked ? styles.circleActive : ""}`}>
          <span className={styles.dot} />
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

Radio.displayName = "Radio";
RadioGroup.displayName = "RadioGroup";
export default Radio;
