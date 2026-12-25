import React, { isValidElement, type ReactNode } from "react";
import { Checkbox, Combobox, Input, NumberInput, Slider } from "@kojidev-io/nirma-ui";

/**
 * Kontrol toolbar playground. Bentuk props-nya mengikuti elemen native (`value`, `onChange(e)`),
 * tetapi yang dirender komponen design system.
 */
type ChangeHandler = (e: { target: { value: string } }) => void;

const text = (node: ReactNode): string => React.Children.toArray(node).join("");

export function Pick({ value, onChange, disabled, children, "aria-label": label }: {
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  const options = React.Children.toArray(children)
    .filter(isValidElement<{ value?: string | number; children?: ReactNode }>)
    .map((o) => ({ value: String(o.props.value ?? text(o.props.children)), label: text(o.props.children) }));
  return (
    <div className="tool-pick">
      <Combobox
        size="sm"
        searchable={false}
        isClearable={false}
        disabled={disabled}
        aria-label={label}
        value={String(value)}
        onValueChange={(v) => (onChange as unknown as ChangeHandler)({ target: { value: v } })}
        options={options}
      />
    </div>
  );
}

export function Check({ label, checked, onChange, disabled }: {
  label: ReactNode;
  checked: boolean;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
}) {
  return <Checkbox size="sm" label={label} checked={checked} onChange={onChange} disabled={disabled} />;
}

export function Num({ value, onChange, min, max, step, "aria-label": label }: {
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
}) {
  return (
    <div className="tool-num">
      <NumberInput
        size="sm"
        aria-label={label}
        value={value}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => v !== null && (onChange as unknown as ChangeHandler)({ target: { value: String(v) } })}
      />
    </div>
  );
}

export function Range({ value, onChange, min, max, step, disabled, "aria-label": label }: {
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  min: number;
  max: number;
  step?: number;
  disabled?: boolean;
  "aria-label"?: string;
}) {
  return (
    <div className="tool-range">
      <Slider
        size="sm"
        aria-label={label}
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={(v) => (onChange as unknown as ChangeHandler)({ target: { value: String(v) } })}
      />
    </div>
  );
}

export function Text({ className, ...props }: Omit<React.ComponentProps<typeof Input>, "size">) {
  return (
    <div className="tool-text">
      <Input size="sm" {...props} />
    </div>
  );
}
