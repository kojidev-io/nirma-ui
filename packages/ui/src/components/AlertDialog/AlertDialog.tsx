import React, { useId, useState } from "react";
import { createPortal } from "react-dom";
import { useOverlay } from "../../hooks/useOverlay";
import modalStyles from "../Modal/Modal.module.css";
import { Button } from "../Button";
import { useMessages } from "../../i18n";

export interface AlertDialogProps {
  /** Tampilkan atau sembunyikan dialog */
  open: boolean;
  /** Dipanggil saat pengguna membatalkan (tombol batal atau Esc) */
  onCancel: () => void;
  /** Dipanggil saat pengguna mengonfirmasi. Jika mengembalikan Promise, tombol menampilkan loading sampai selesai */
  onConfirm: () => void | Promise<unknown>;
  /** Judul dialog; juga menjadi label aksesibel */
  title: React.ReactNode;
  /** Penjelasan tindakan dan akibatnya (dibacakan screen reader) */
  description?: React.ReactNode;
  /** Konten tambahan di bawah deskripsi */
  children?: React.ReactNode;
  /** Teks tombol konfirmasi */
  confirmLabel?: string;
  /** Teks tombol batal */
  cancelLabel?: string;
  /** Gaya tombol konfirmasi; "danger" untuk tindakan destruktif */
  variant?: "default" | "danger";
  /** Tampilkan loading pada tombol konfirmasi dan kunci dialog */
  isLoading?: boolean;
  /** Tutup (batalkan) saat overlay diklik. Default false agar tidak tertutup tak sengaja */
  closeOnOverlayClick?: boolean;
  /** Lebar dialog */
  size?: "sm" | "md" | "lg";
  /** Class tambahan untuk panel */
  className?: string;
}

export function AlertDialog({
  open,
  onCancel,
  onConfirm,
  title,
  description,
  children,
  confirmLabel,
  cancelLabel,
  variant = "default",
  isLoading = false,
  closeOnOverlayClick = false,
  size = "sm",
  className,
}: AlertDialogProps) {
  const msg = useMessages();
  const [pending, setPending] = useState(false);
  const busy = isLoading || pending;
  const panelRef = useOverlay({ open, onClose: () => !busy && onCancel() });
  const titleId = useId();
  const descId = useId();

  if (!open || typeof document === "undefined") return null;

  const confirm = async () => {
    if (busy) return;
    const result = onConfirm();
    if (result && typeof (result as Promise<unknown>).then === "function") {
      setPending(true);
      try {
        await result;
      } finally {
        setPending(false);
      }
    }
  };

  return createPortal(
    <div
      className={modalStyles.overlay}
      onMouseDown={(e) => {
        if (closeOnOverlayClick && !busy && e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={[modalStyles.panel, modalStyles[size], className].filter(Boolean).join(" ")}
      >
        <div className={modalStyles.header}>
          <div className={modalStyles.headings}>
            <h2 id={titleId} className={modalStyles.title}>
              {title}
            </h2>
            {description && (
              <p id={descId} className={modalStyles.description}>
                {description}
              </p>
            )}
          </div>
        </div>
        {children && <div className={modalStyles.body}>{children}</div>}
        {/* Tombol batal berada pertama di DOM sehingga menerima fokus awal (pilihan paling aman). */}
        <div className={modalStyles.footer}>
          <Button variant="outline" onClick={onCancel} disabled={busy}>
            {cancelLabel ?? msg.cancel}
          </Button>
          <Button variant={variant === "danger" ? "danger" : "primary"} onClick={confirm} isLoading={busy}>
            {confirmLabel ?? msg.confirm}
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
}

AlertDialog.displayName = "AlertDialog";
