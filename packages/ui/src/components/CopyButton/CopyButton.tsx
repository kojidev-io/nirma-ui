import React, { useEffect, useRef, useState } from "react";
import styles from "./CopyButton.module.css";
import { useMessages } from "../../i18n";

export interface CopyButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "children"> {
  /** Teks yang disalin ke clipboard */
  value: string;
  /** Durasi status "tersalin" (ms) */
  timeout?: number;
  /** Label teks di samping ikon; kosongkan untuk tombol ikon saja */
  label?: React.ReactNode;
  /** Label saat berhasil menyalin */
  copiedLabel?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  /** Dipanggil setelah berhasil menyalin */
  onCopied?: (value: string) => void;
}

export const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  ({ value, timeout = 1800, label, copiedLabel = "Tersalin", size = "md", onCopied, className, ...props }, ref) => {
    const msg = useMessages();
    const [copied, setCopied] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      setCopied(true);
      onCopied?.(value);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), timeout);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-label={label ? undefined : copied ? msg.copied : msg.copy}
        className={[styles.btn, styles[size], copied && styles.copied, !label && styles.iconOnly, className].filter(Boolean).join(" ")}
        onClick={copy}
        {...props}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {copied ? (
            <polyline points="20 6 9 17 4 12" />
          ) : (
            <>
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </>
          )}
        </svg>
        {label && <span>{copied ? copiedLabel : label}</span>}
      </button>
    );
  }
);
CopyButton.displayName = "CopyButton";
