import React, { useId } from "react";
import { createPortal } from "react-dom";
import { useOverlay } from "../../hooks/useOverlay";
import styles from "./Modal.module.css";
import { useMessages } from "../../i18n";

export interface ModalProps {
  /** Tampilkan atau sembunyikan modal */
  open: boolean;
  /** Dipanggil saat pengguna meminta menutup (Esc, klik overlay, tombol tutup) */
  onClose: () => void;
  /** Judul modal; juga menjadi label aksesibel */
  title?: React.ReactNode;
  /** Keterangan singkat di bawah judul */
  description?: React.ReactNode;
  /** Isi modal */
  children?: React.ReactNode;
  /** Area aksi di bagian bawah (biasanya tombol) */
  footer?: React.ReactNode;
  /** Lebar modal */
  size?: "sm" | "md" | "lg";
  /** Tutup saat overlay diklik */
  closeOnOverlayClick?: boolean;
  /** Tutup saat tombol Esc ditekan */
  closeOnEsc?: boolean;
  /** Tampilkan tombol tutup (x) di pojok */
  showCloseButton?: boolean;
  /** Class tambahan untuk panel modal */
  className?: string;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  closeOnOverlayClick = true,
  closeOnEsc = true,
  showCloseButton = true,
  className,
}: ModalProps) {
  const msg = useMessages();
  const panelRef = useOverlay({ open, onClose, closeOnEsc });
  const titleId = useId();
  const descId = useId();

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className={styles.overlay}
      onMouseDown={(e) => {
        if (closeOnOverlayClick && e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={[styles.panel, styles[size], className].filter(Boolean).join(" ")}
      >
        {(title || description || showCloseButton) && (
          <div className={styles.header}>
            <div className={styles.headings}>
              {title && (
                <h2 id={titleId} className={styles.title}>
                  {title}
                </h2>
              )}
              {description && (
                <p id={descId} className={styles.description}>
                  {description}
                </p>
              )}
            </div>
            {showCloseButton && (
              <button type="button" className={styles.close} onClick={onClose} aria-label={msg.close}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}
        {children && <div className={styles.body}>{children}</div>}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

Modal.displayName = "Modal";
