import React, { createContext, useContext } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Toggle.module.css";

type Size = "sm" | "md" | "lg";
type Variant = "default" | "outline";

export interface ToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "value"> {
  /** Status tekan (terkontrol) */
  pressed?: boolean;
  /** Status tekan awal (tidak terkontrol) */
  defaultPressed?: boolean;
  /** Dipanggil saat status berubah */
  onPressedChange?: (pressed: boolean) => void;
  size?: Size;
  variant?: Variant;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ pressed, defaultPressed = false, onPressedChange, size = "md", variant = "default", className, onClick, ...props }, ref) => {
    const [isPressed, setPressed] = useControllable(pressed, defaultPressed, onPressedChange);
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isPressed}
        className={[styles.toggle, styles[size], styles[variant], isPressed && styles.on, className].filter(Boolean).join(" ")}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setPressed(!isPressed);
        }}
        {...props}
      />
    );
  }
);
Toggle.displayName = "Toggle";

interface GroupCtx {
  isOn: (v: string) => boolean;
  toggle: (v: string) => void;
  size: Size;
  variant: Variant;
  disabled: boolean;
}
const Ctx = createContext<GroupCtx | null>(null);

export interface ToggleGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Satu pilihan atau banyak pilihan */
  type?: "single" | "multiple";
  /** Nilai terpilih (terkontrol) */
  value?: string[];
  /** Nilai terpilih awal (tidak terkontrol) */
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  size?: Size;
  variant?: Variant;
  disabled?: boolean;
}

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  ({ type = "single", value, defaultValue = [], onValueChange, size = "md", variant = "default", disabled = false, className, children, ...props }, ref) => {
    const [current, setCurrent] = useControllable<string[]>(value, defaultValue, onValueChange);
    const toggle = (v: string) => {
      if (type === "single") setCurrent(current.includes(v) ? [] : [v]);
      else setCurrent(current.includes(v) ? current.filter((x) => x !== v) : [...current, v]);
    };
    return (
      <Ctx.Provider value={{ isOn: (v) => current.includes(v), toggle, size, variant, disabled }}>
        <div ref={ref} role="group" className={[styles.group, className].filter(Boolean).join(" ")} {...props}>
          {children}
        </div>
      </Ctx.Provider>
    );
  }
);
ToggleGroup.displayName = "ToggleGroup";

export interface ToggleGroupItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  value: string;
}

export const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ value, className, disabled, ...props }, ref) => {
    const ctx = useContext(Ctx);
    if (!ctx) throw new Error("ToggleGroupItem harus berada di dalam <ToggleGroup>");
    const on = ctx.isOn(value);
    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={on}
        disabled={disabled || ctx.disabled}
        className={[styles.toggle, styles.grouped, styles[ctx.size], styles[ctx.variant], on && styles.on, className].filter(Boolean).join(" ")}
        onClick={() => ctx.toggle(value)}
        {...props}
      />
    );
  }
);
ToggleGroupItem.displayName = "ToggleGroupItem";
