import React, { createContext, useContext, useId } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Tabs.module.css";

interface TabsContextValue {
  value: string;
  setValue: (v: string) => void;
  baseId: string;
  variant: "underline" | "pill";
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(part: string) {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error(`${part} must be used within <Tabs>`);
  return ctx;
}

const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(" ");

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Tab aktif (terkontrol) */
  value?: string;
  /** Tab aktif awal (tidak terkontrol) */
  defaultValue?: string;
  /** Dipanggil saat tab aktif berubah */
  onValueChange?: (value: string) => void;
  /** Gaya tampilan daftar tab */
  variant?: "underline" | "pill";
}

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ value: valueProp, defaultValue = "", onValueChange, variant = "underline", className, children, ...props }, ref) => {
    const [value, setValue] = useControllable<string>(valueProp, defaultValue, onValueChange);
    const baseId = useId();
    return (
      <TabsContext.Provider value={{ value, setValue, baseId, variant }}>
        <div ref={ref} className={cx(styles.root, className)} {...props}>
          {children}
        </div>
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = "Tabs";

export interface TabsListProps extends React.HTMLAttributes<HTMLDivElement> {}

export const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, onKeyDown, children, ...props }, ref) => {
    const { variant } = useTabs("TabsList");

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented) return;
      const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
      if (!keys.includes(e.key)) return;
      const tabs = Array.from(
        e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')
      );
      if (tabs.length === 0) return;
      const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
      let next = current;
      if (e.key === "ArrowRight") next = (current + 1) % tabs.length;
      if (e.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = tabs.length - 1;
      e.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    };

    return (
      <div
        ref={ref}
        role="tablist"
        className={cx(styles.list, styles[variant], className)}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </div>
    );
  }
);
TabsList.displayName = "TabsList";

export interface TabsTriggerProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  /** Identitas unik tab; harus sama dengan `value` pada TabsContent */
  value: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ value, className, onClick, children, ...props }, ref) => {
    const ctx = useTabs("TabsTrigger");
    const active = ctx.value === value;
    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        id={`${ctx.baseId}-trigger-${value}`}
        aria-selected={active}
        aria-controls={`${ctx.baseId}-content-${value}`}
        tabIndex={active ? 0 : -1}
        className={cx(styles.trigger, active && styles.active, className)}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) ctx.setValue(value);
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);
TabsTrigger.displayName = "TabsTrigger";

export interface TabsContentProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "value"> {
  /** Identitas tab pemilik panel ini */
  value: string;
}

export const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ value, className, children, ...props }, ref) => {
    const ctx = useTabs("TabsContent");
    if (ctx.value !== value) return null;
    return (
      <div
        ref={ref}
        role="tabpanel"
        id={`${ctx.baseId}-content-${value}`}
        aria-labelledby={`${ctx.baseId}-trigger-${value}`}
        tabIndex={0}
        className={cx(styles.content, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);
TabsContent.displayName = "TabsContent";
