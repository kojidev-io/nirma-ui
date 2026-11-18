import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Toast.module.css";
import { useMessages } from "../../i18n";

export interface ToastOptions {
  /** Judul tebal toast */
  title?: React.ReactNode;
  /** Isi pesan */
  description?: React.ReactNode;
  /** Gaya dan makna toast */
  variant?: "default" | "success" | "warning" | "danger";
  /** Lama tampil dalam ms; 0 = tidak hilang otomatis */
  duration?: number;
}

interface ToastItem extends ToastOptions {
  id: number;
}

interface ToastContextValue {
  /** Tampilkan toast baru; mengembalikan id untuk `dismiss` */
  toast: (options: ToastOptions) => number;
  /** Tutup toast berdasarkan id */
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/** Hook untuk memunculkan toast; harus dipakai di dalam `<ToastProvider>`. */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

export interface ToastProviderProps {
  children?: React.ReactNode;
  /** Posisi tumpukan toast di layar */
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  /** Durasi default tiap toast (ms) */
  duration?: number;
  /** Jumlah toast maksimum yang tampil sekaligus; yang tertua dibuang */
  maxToasts?: number;
}

function ToastView({ item, defaultDuration, onDismiss }: { item: ToastItem; defaultDuration: number; onDismiss: (id: number) => void }) {
  const duration = item.duration ?? defaultDuration;
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!duration || paused) return;
    const t = setTimeout(() => onDismiss(item.id), duration);
    return () => clearTimeout(t);
  }, [duration, paused, item.id, onDismiss]);

  const msg = useMessages();
  const variant = item.variant ?? "default";
  return (
    <div
      role={variant === "danger" || variant === "warning" ? "alert" : "status"}
      className={`${styles.toast} ${styles[variant]}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className={styles.body}>
        {item.title && <div className={styles.title}>{item.title}</div>}
        {item.description && <div className={styles.description}>{item.description}</div>}
      </div>
      <button type="button" className={styles.close} onClick={() => onDismiss(item.id)} aria-label={msg.closeNotification}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

export function ToastProvider({ children, position = "bottom-right", duration = 4000, maxToasts = 5 }: ToastProviderProps) {
  const msg = useMessages();
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => setItems((list) => list.filter((t) => t.id !== id)), []);
  const toast = useCallback(
    (options: ToastOptions) => {
      const id = nextId.current++;
      setItems((list) => [...list, { ...options, id }].slice(-maxToasts));
      return id;
    },
    [maxToasts]
  );

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {typeof document !== "undefined" &&
        createPortal(
          <div className={`${styles.viewport} ${styles[position]}`} role="region" aria-label={msg.notifications} aria-live="polite">
            {items.map((item) => (
              <ToastView key={item.id} item={item} defaultDuration={duration} onDismiss={dismiss} />
            ))}
          </div>,
          document.body
        )}
    </ToastContext.Provider>
  );
}

ToastProvider.displayName = "ToastProvider";
