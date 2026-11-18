import React, { createContext, useContext, useState } from "react";
import styles from "./Accordion.module.css";

interface AccordionContextType {
  type: "single" | "multiple";
  openValues: string[];
  toggleItem: (value: string) => void;
}

const AccordionContext = createContext<AccordionContextType | null>(null);

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  /** Pada type="single", izinkan menutup panel yang sedang terbuka */
  collapsible?: boolean;
  defaultValue?: string | string[];
  value?: string | string[];
  onValueChange?: (value: string[]) => void;
}

export const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      children,
      type = "single",
      collapsible = true,
      defaultValue,
      value,
      onValueChange,
      className,
      ...props
    },
    ref
  ) => {
    const isControlled = value !== undefined;
    const initialOpen = () => {
      if (defaultValue) {
        return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
      }
      return [];
    };

    const [internalOpen, setInternalOpen] = useState<string[]>(initialOpen);
    const openValues = isControlled
      ? Array.isArray(value)
        ? value
        : [value]
      : internalOpen;

    const toggleItem = (val: string) => {
      let next: string[];
      if (type === "single") {
        next = openValues.includes(val) ? (collapsible ? [] : [val]) : [val];
      } else {
        next = openValues.includes(val)
          ? openValues.filter((v) => v !== val)
          : [...openValues, val];
      }

      if (!isControlled) {
        setInternalOpen(next);
      }
      onValueChange?.(next);
    };

    return (
      <AccordionContext.Provider value={{ type, openValues, toggleItem }}>
        <div
          ref={ref}
          className={[styles.accordion, className].filter(Boolean).join(" ")}
          {...props}
        >
          {children}
        </div>
      </AccordionContext.Provider>
    );
  }
);
Accordion.displayName = "Accordion";

interface AccordionItemContextType {
  value: string;
  isOpen: boolean;
  disabled: boolean;
}
const AccordionItemContext = createContext<AccordionItemContextType | null>(null);

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
}

export const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ children, value, disabled = false, className, ...props }, ref) => {
    const ctx = useContext(AccordionContext);
    if (!ctx) throw new Error("AccordionItem must be used within an Accordion");

    const isOpen = ctx.openValues.includes(value);

    return (
      <AccordionItemContext.Provider value={{ value, isOpen, disabled }}>
        <div
          ref={ref}
          data-state={isOpen ? "open" : "closed"}
          data-disabled={disabled ? "true" : undefined}
          className={[styles.item, isOpen && styles.itemOpen, disabled && styles.itemDisabled, className]
            .filter(Boolean)
            .join(" ")}
          {...props}
        >
          {children}
        </div>
      </AccordionItemContext.Provider>
    );
  }
);
AccordionItem.displayName = "AccordionItem";

export interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ children, className, ...props }, ref) => {
    const rootCtx = useContext(AccordionContext);
    const itemCtx = useContext(AccordionItemContext);

    if (!rootCtx || !itemCtx) {
      throw new Error("AccordionTrigger must be used within an AccordionItem");
    }

    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={itemCtx.isOpen}
        disabled={itemCtx.disabled}
        onClick={() => rootCtx.toggleItem(itemCtx.value)}
        className={[styles.trigger, className].filter(Boolean).join(" ")}
        {...props}
      >
        <span className={styles.triggerText}>{children}</span>
        <svg
          className={[styles.chevron, itemCtx.isOpen && styles.chevronOpen]
            .filter(Boolean)
            .join(" ")}
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
    );
  }
);
AccordionTrigger.displayName = "AccordionTrigger";

export interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {}

export const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ children, className, ...props }, ref) => {
    const itemCtx = useContext(AccordionItemContext);
    if (!itemCtx) {
      throw new Error("AccordionContent must be used within an AccordionItem");
    }

    if (!itemCtx.isOpen) return null;

    return (
      <div
        ref={ref}
        className={[styles.content, className].filter(Boolean).join(" ")}
        {...props}
      >
        <div className={styles.contentInner}>{children}</div>
      </div>
    );
  }
);
AccordionContent.displayName = "AccordionContent";
