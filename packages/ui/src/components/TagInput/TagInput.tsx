import { useId, useRef, useState } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./TagInput.module.css";
import { useMessages } from "../../i18n";

export interface TagInputProps {
  /** Daftar tag (terkontrol) */
  value?: string[];
  /** Daftar tag awal (tidak terkontrol) */
  defaultValue?: string[];
  /** Dipanggil dengan daftar tag baru */
  onValueChange?: (tags: string[]) => void;
  /** Label teks di atas field */
  label?: string;
  /** Teks petunjuk saat input kosong */
  placeholder?: string;
  /** Teks bantuan di bawah field. Disembunyikan saat `error` terisi */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran kontrol */
  size?: "sm" | "md" | "lg";
  /** Nonaktifkan interaksi */
  disabled?: boolean;
  /** Tandai field wajib diisi */
  required?: boolean;
  /** Jumlah tag maksimum; input berhenti menerima tag baru setelah tercapai */
  maxTags?: number;
  /** Izinkan tag dengan teks yang sama */
  allowDuplicates?: boolean;
  /** Validasi tag sebelum ditambahkan; kembalikan `false` untuk menolak */
  validate?: (tag: string) => boolean;
  /** Nama field untuk submit form; dikirim sebagai satu input tersembunyi per tag */
  name?: string;
  /** ID elemen input teks */
  id?: string;
  /** Class tambahan untuk elemen root */
  className?: string;
}

export function TagInput({
  value: valueProp,
  defaultValue = [],
  onValueChange,
  label,
  placeholder: placeholderProp,
  helperText,
  error,
  size = "md",
  disabled = false,
  required = false,
  maxTags,
  allowDuplicates = false,
  validate,
  name,
  id,
  className,
}: TagInputProps) {
  const msg = useMessages();
  const placeholder = placeholderProp ?? msg.tagPlaceholder;
  const [tags, setTags] = useControllable<string[]>(valueProp, defaultValue, onValueChange);
  const [draft, setDraft] = useState("");
  const [rejected, setRejected] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const autoId = useId();
  const inputId = id ?? autoId;
  const full = maxTags !== undefined && tags.length >= maxTags;

  const add = (raw: string) => {
    const tag = raw.trim();
    if (!tag) return;
    const invalid = full || (!allowDuplicates && tags.includes(tag)) || (validate && !validate(tag));
    if (invalid) {
      setRejected(true);
      return;
    }
    setRejected(false);
    setTags([...tags, tag]);
    setDraft("");
  };

  const remove = (i: number) => {
    if (disabled) return;
    setTags(tags.filter((_, idx) => idx !== i));
    inputRef.current?.focus();
  };

  return (
    <div className={[styles.wrapper, (error || rejected) && styles.hasError, className].filter(Boolean).join(" ")}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}

      <div className={`${styles.field} ${styles[size]} ${disabled ? styles.disabled : ""}`} onClick={() => inputRef.current?.focus()}>
        {tags.map((tag, i) => (
          <span key={`${tag}-${i}`} className={styles.tag}>
            {tag}
            <button type="button" className={styles.remove} disabled={disabled} aria-label={msg.removeItem(tag)} tabIndex={-1} onClick={(e) => { e.stopPropagation(); remove(i); }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          className={styles.input}
          value={draft}
          disabled={disabled || full}
          required={required && tags.length === 0}
          placeholder={tags.length === 0 ? placeholder : undefined}
          aria-invalid={Boolean(error) || rejected}
          onChange={(e) => {
            setRejected(false);
            const v = e.target.value;
            if (v.endsWith(",")) add(v.slice(0, -1));
            else setDraft(v);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(draft);
            } else if (e.key === "Backspace" && draft === "" && tags.length > 0) {
              remove(tags.length - 1);
            }
          }}
          onBlur={() => draft.trim() && add(draft)}
        />
      </div>

      {name && tags.map((t, i) => <input key={i} type="hidden" name={name} value={t} />)}

      {error ? (
        <span className={styles.errorText} role="alert">
          {error}
        </span>
      ) : helperText || maxTags ? (
        <span className={styles.helperText}>
          {helperText}
          {helperText && maxTags ? " · " : ""}
          {maxTags ? msg.tagCount(tags.length, maxTags) : ""}
        </span>
      ) : null}
    </div>
  );
}

TagInput.displayName = "TagInput";
