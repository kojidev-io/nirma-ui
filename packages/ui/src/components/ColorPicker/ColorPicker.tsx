import React, { useEffect, useId, useRef, useState } from "react";
import { useControllable } from "../../hooks/useControllable";
import { useMessages } from "../../i18n";
import styles from "./ColorPicker.module.css";

export interface ColorPickerProps {
  /** Warna terpilih, format hex `#rrggbb` (terkontrol) */
  value?: string;
  /** Warna awal (tidak terkontrol) */
  defaultValue?: string;
  /** Dipanggil dengan hex `#rrggbb` setiap warna berubah */
  onChange?: (value: string) => void;
  /** Label teks di atas field */
  label?: string;
  /** Teks bantuan di bawah field. Disembunyikan saat `error` terisi */
  helperText?: string;
  /** Pesan error validasi */
  error?: string;
  /** Ukuran trigger */
  size?: "sm" | "md" | "lg";
  /** Warna pintasan di panel; kosongkan array untuk menyembunyikan */
  presets?: string[];
  /** Nonaktifkan interaksi */
  disabled?: boolean;
  /** Tandai field wajib diisi */
  required?: boolean;
  /** Nama field untuk submit form (input tersembunyi berisi hex) */
  name?: string;
  /** ID elemen trigger */
  id?: string;
  /** Class tambahan untuk elemen root */
  className?: string;
}

const DEFAULT_PRESETS = [
  "#0f172a", "#64748b", "#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0d9488", "#2563eb",
  "#4f46e5", "#9333ea", "#db2777", "#ffffff", "#e2e8f0", "#fca5a5", "#86efac", "#93c5fd",
];

type HSV = { h: number; s: number; v: number };

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Normalisasi "#abc" / "abc" / "#aabbcc" menjadi "#aabbcc"; null jika tidak valid. */
export function normalizeHex(input: string): string | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(input.trim());
  if (!m) return null;
  let h = m[1].toLowerCase();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return `#${h}`;
}

function hexToHsv(hex: string): HSV {
  const n = normalizeHex(hex) ?? "#000000";
  const r = parseInt(n.slice(1, 3), 16) / 255;
  const g = parseInt(n.slice(3, 5), 16) / 255;
  const b = parseInt(n.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  let h = 0;
  if (d !== 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max === 0 ? 0 : d / max, v: max };
}

function hsvToHex({ h, s, v }: HSV): string {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    const val = v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
    return Math.round(val * 255).toString(16).padStart(2, "0");
  }
  return `#${f(5)}${f(3)}${f(1)}`;
}

export function ColorPicker({
  value: valueProp,
  defaultValue = "#2563eb",
  onChange,
  label,
  helperText,
  error,
  size = "md",
  presets = DEFAULT_PRESETS,
  disabled = false,
  required = false,
  name,
  id,
  className,
}: ColorPickerProps) {
  const msg = useMessages();
  const [value, setValue] = useControllable<string>(valueProp, normalizeHex(defaultValue) ?? "#000000", onChange);
  const hex = normalizeHex(value) ?? "#000000";
  const [open, setOpen] = useState(false);
  const [hsv, setHsv] = useState<HSV>(() => hexToHsv(hex));
  const [draft, setDraft] = useState(hex);
  const [draftInvalid, setDraftInvalid] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const autoId = useId();
  const triggerId = id ?? `${autoId}-trigger`;

  // Sinkronkan state HSV dari value bila berubah dari luar (mempertahankan hue saat s/v = 0).
  useEffect(() => {
    if (hsvToHex(hsv) !== hex) setHsv((prev) => {
      const next = hexToHsv(hex);
      return next.s === 0 || next.v === 0 ? { ...next, h: prev.h } : next;
    });
    setDraft(hex);
    setDraftInvalid(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hex]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const commit = (next: HSV) => {
    setHsv(next);
    setValue(hsvToHex(next));
  };

  const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = areaRef.current!.getBoundingClientRect();
    const s = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const v = 1 - clamp((e.clientY - rect.top) / rect.height, 0, 1);
    commit({ ...hsv, s, v });
  };

  const onAreaKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 0.1 : 0.02;
    let { s, v } = hsv;
    if (e.key === "ArrowLeft") s -= step;
    else if (e.key === "ArrowRight") s += step;
    else if (e.key === "ArrowUp") v += step;
    else if (e.key === "ArrowDown") v -= step;
    else return;
    e.preventDefault();
    commit({ ...hsv, s: clamp(s, 0, 1), v: clamp(v, 0, 1) });
  };

  const commitDraft = () => {
    const n = normalizeHex(draft);
    if (!n) {
      setDraftInvalid(true);
      return;
    }
    setDraftInvalid(false);
    setHsv(hexToHsv(n));
    setValue(n);
  };

  return (
    <div ref={rootRef} className={[styles.wrapper, error && styles.hasError, className].filter(Boolean).join(" ")}>
      {label && (
        <label htmlFor={triggerId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={Boolean(error)}
        aria-required={required || undefined}
        aria-label={label ? undefined : `${msg.pickColor}: ${hex}`}
        className={`${styles.trigger} ${styles[size]}`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            e.stopPropagation();
            setOpen(false);
          }
        }}
      >
        <span className={styles.swatch} aria-hidden="true">
          <span className={styles.swatchFill} style={{ background: hex }} />
        </span>
        <span className={styles.value}>{hex}</span>
      </button>

      {open && (
        <div
          className={styles.panel}
          role="dialog"
          aria-label={msg.pickColor}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              setOpen(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <div
            ref={areaRef}
            className={styles.area}
            style={{ backgroundColor: `hsl(${hsv.h}, 100%, 50%)` }}
            role="slider"
            tabIndex={0}
            aria-label={msg.colorArea}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(hsv.s * 100)}
            aria-valuetext={`${Math.round(hsv.s * 100)}%, ${Math.round(hsv.v * 100)}%`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture?.(e.pointerId);
              fromPointer(e);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) fromPointer(e);
            }}
            onKeyDown={onAreaKey}
          >
            <span className={styles.thumb} style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, background: hex }} />
          </div>

          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={Math.round(hsv.h)}
            aria-label={msg.hue}
            className={styles.hue}
            onChange={(e) => commit({ ...hsv, h: Number(e.target.value) })}
          />

          <div className={styles.hexRow}>
            <span className={styles.swatch} aria-hidden="true">
              <span className={styles.swatchFill} style={{ background: hex }} />
            </span>
            <input
              type="text"
              className={`${styles.hexInput} ${draftInvalid ? styles.hexInvalid : ""}`}
              aria-label={msg.hexCode}
              aria-invalid={draftInvalid}
              spellCheck={false}
              maxLength={7}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setDraftInvalid(false);
              }}
              onBlur={commitDraft}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  commitDraft();
                }
              }}
            />
          </div>

          {presets.length > 0 && (
            <div className={styles.presets}>
              {presets.map((p) => {
                const n = normalizeHex(p);
                if (!n) return null;
                return (
                  <button
                    key={n}
                    type="button"
                    aria-label={n}
                    aria-pressed={n === hex}
                    className={`${styles.preset} ${n === hex ? styles.presetActive : ""}`}
                    style={{ background: n }}
                    onClick={() => {
                      setHsv(hexToHsv(n));
                      setValue(n);
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}

      {name && <input type="hidden" name={name} value={hex} />}

      {error ? (
        <span className={styles.errorText} role="alert">
          {error}
        </span>
      ) : helperText ? (
        <span className={styles.helperText}>{helperText}</span>
      ) : null}
    </div>
  );
}

ColorPicker.displayName = "ColorPicker";
