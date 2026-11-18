import { useId, useRef, useState } from "react";
import styles from "./FileUpload.module.css";
import { useMessages } from "../../i18n";

export interface FileRejection {
  file: File;
  reason: "type" | "size" | "count";
}

export interface FileUploadProps {
  /** Dipanggil dengan daftar berkas yang diterima setiap berubah */
  onFilesChange?: (files: File[]) => void;
  /** Dipanggil dengan berkas yang ditolak beserta alasannya */
  onReject?: (rejections: FileRejection[]) => void;
  /** Tipe berkas yang diterima, format sama dengan atribut `accept` (mis. "image/*,.pdf") */
  accept?: string;
  /** Izinkan memilih lebih dari satu berkas */
  multiple?: boolean;
  /** Ukuran maksimum per berkas, dalam byte */
  maxSize?: number;
  /** Jumlah berkas maksimum (hanya untuk `multiple`) */
  maxFiles?: number;
  /** Nonaktifkan interaksi */
  disabled?: boolean;
  /** Label teks di atas area unggah */
  label?: string;
  /** Teks utama di dalam area unggah */
  title?: string;
  /** Keterangan di dalam area unggah, mis. batas ukuran */
  description?: string;
  /** Pesan error validasi dari luar */
  error?: string;
  /** Nama field untuk submit form */
  name?: string;
  /** Class tambahan untuk elemen root */
  className?: string;
}

const formatSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

function matchesAccept(file: File, accept?: string) {
  if (!accept) return true;
  return accept
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .some((t) => {
      if (t.startsWith(".")) return file.name.toLowerCase().endsWith(t);
      if (t.endsWith("/*")) return file.type.toLowerCase().startsWith(t.slice(0, -1));
      return file.type.toLowerCase() === t;
    });
}

export function FileUpload({
  onFilesChange,
  onReject,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  disabled = false,
  label,
  title: titleProp,
  description,
  error,
  name,
  className,
}: FileUploadProps) {
  const msg = useMessages();
  const title = titleProp ?? msg.fileUploadTitle;
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const [rejections, setRejections] = useState<FileRejection[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const labelId = useId();

  const addFiles = (incoming: File[]) => {
    if (disabled || incoming.length === 0) return;
    const rejected: FileRejection[] = [];
    let next = multiple ? [...files] : [];
    const candidates = multiple ? incoming : incoming.slice(0, 1);
    for (const file of candidates) {
      if (!matchesAccept(file, accept)) rejected.push({ file, reason: "type" });
      else if (maxSize !== undefined && file.size > maxSize) rejected.push({ file, reason: "size" });
      else if (multiple && maxFiles !== undefined && next.length >= maxFiles) rejected.push({ file, reason: "count" });
      else next.push(file);
    }
    setRejections(rejected);
    if (rejected.length) onReject?.(rejected);
    setFiles(next);
    onFilesChange?.(next);
  };

  const removeAt = (i: number) => {
    const next = files.filter((_, idx) => idx !== i);
    setFiles(next);
    setRejections([]);
    onFilesChange?.(next);
    if (inputRef.current) inputRef.current.value = "";
  };

  const reasonText = (r: FileRejection) =>
    r.reason === "type" ? msg.rejectType : r.reason === "size" ? msg.rejectSize(formatSize(maxSize ?? 0)) : msg.rejectMax(maxFiles ?? 0);

  const open = () => !disabled && inputRef.current?.click();

  return (
    <div className={[styles.wrapper, className].filter(Boolean).join(" ")}>
      {label && (
        <span id={labelId} className={styles.label}>
          {label}
        </span>
      )}

      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled || undefined}
        aria-labelledby={label ? labelId : undefined}
        className={[styles.zone, dragging && styles.dragging, disabled && styles.disabled, (error || rejections.length > 0) && styles.hasError]
          .filter(Boolean)
          .join(" ")}
        onClick={open}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(Array.from(e.dataTransfer.files));
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={styles.icon}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <span className={styles.title}>{title}</span>
        {description && <span className={styles.description}>{description}</span>}
        <input
          ref={inputRef}
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className={styles.hiddenInput}
          tabIndex={-1}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => {
            addFiles(Array.from(e.target.files ?? []));
            if (!multiple) e.target.value = "";
          }}
        />
      </div>

      {rejections.length > 0 && (
        <ul className={styles.errors} role="alert">
          {rejections.map((r, i) => (
            <li key={i}>
              {r.file.name}: {reasonText(r)}
            </li>
          ))}
        </ul>
      )}
      {error && (
        <span className={styles.errorText} role="alert">
          {error}
        </span>
      )}

      {files.length > 0 && (
        <ul className={styles.list}>
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className={styles.item}>
              <span className={styles.fileName}>{f.name}</span>
              <span className={styles.fileSize}>{formatSize(f.size)}</span>
              <button type="button" className={styles.remove} aria-label={msg.removeItem(f.name)} onClick={() => removeAt(i)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

FileUpload.displayName = "FileUpload";
