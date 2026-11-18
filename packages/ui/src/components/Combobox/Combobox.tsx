import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { useControllable } from "../../hooks/useControllable";
import styles from "./Combobox.module.css";
import { useMessages } from "../../i18n";

export interface ComboboxOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  /** Daftar opsi */
  options: ComboboxOption[];
  /** Nilai terpilih (terkontrol) */
  value?: string;
  /** Nilai awal (tidak terkontrol) */
  defaultValue?: string;
  /** Dipanggil dengan nilai opsi terpilih; string kosong saat dihapus */
  onValueChange?: (value: string) => void;
  /** Label teks di atas field */
  label?: string;
  /** Teks petunjuk saat belum ada pilihan */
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
  /** Tampilkan tombol hapus (x) saat ada pilihan */
  isClearable?: boolean;
  /** Pesan saat tidak ada opsi yang cocok */
  emptyMessage?: string;
  /** Fungsi penyaring kustom; default mencocokkan label tanpa membedakan huruf besar/kecil */
  filter?: (option: ComboboxOption, query: string) => boolean;
  /** Nama field untuk submit form (input tersembunyi) */
  name?: string;
  /** ID elemen input */
  id?: string;
  /** Class tambahan untuk elemen root */
  className?: string;
  /** Label aksesibel bila `label` tidak ditampilkan */
  "aria-label"?: string;
  /** Izinkan memilih banyak opsi; pilihan tampil sebagai chip. Gunakan `values` / `onValuesChange` */
  multiple?: boolean;
  /** Nilai terpilih untuk mode `multiple` (terkontrol) */
  values?: string[];
  /** Nilai awal untuk mode `multiple` (tidak terkontrol) */
  defaultValues?: string[];
  /** Dipanggil dengan daftar nilai terpilih (mode `multiple`) */
  onValuesChange?: (values: string[]) => void;
  /** Izinkan mengetik untuk menyaring opsi. Jika false, tampil sebagai select biasa */
  searchable?: boolean;
  /** Tutup daftar setelah memilih; default true untuk single dan false untuk `multiple` */
  closeOnSelect?: boolean;
  /** Batas jumlah pilihan pada mode `multiple` */
  maxSelected?: number;
}

const defaultFilter = (o: ComboboxOption, q: string) => o.label.toLowerCase().includes(q.trim().toLowerCase());

export function Combobox({
  options,
  value: valueProp,
  defaultValue = "",
  onValueChange,
  label,
  placeholder: placeholderProp,
  helperText,
  error,
  size = "md",
  disabled = false,
  required = false,
  isClearable = true,
  emptyMessage: emptyMessageProp,
  filter = defaultFilter,
  name,
  id,
  className,
  "aria-label": ariaLabel,
  multiple = false,
  values: valuesProp,
  defaultValues = [],
  onValuesChange,
  searchable = true,
  closeOnSelect: closeOnSelectProp,
  maxSelected,
}: ComboboxProps) {
  const msg = useMessages();
  const placeholder = placeholderProp ?? msg.search;
  const emptyMessage = emptyMessageProp ?? msg.noResults;
  const [value, setValue] = useControllable<string>(valueProp, defaultValue, onValueChange);
  const [values, setValues] = useControllable<string[]>(valuesProp, defaultValues, onValuesChange);
  const closeOnSelect = closeOnSelectProp ?? !multiple;
  const selectedValues = multiple ? values : value ? [value] : [];
  const isSelected = (v: string) => selectedValues.includes(v);
  const atMax = multiple && maxSelected !== undefined && values.length >= maxSelected;
  const isDisabled = (o: ComboboxOption) => Boolean(o.disabled) || (atMax && !isSelected(o.value));
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const autoId = useId();
  const inputId = id ?? `${autoId}-input`;
  const listId = `${autoId}-list`;

  const selected = options.find((o) => o.value === value);
  const selectedOptions = multiple ? values.map((v) => options.find((o) => o.value === v)).filter((o): o is ComboboxOption => Boolean(o)) : [];
  const filtered = useMemo(
    () => (query ? options.filter((o) => filter(o, query)) : options),
    [options, query, filter]
  );

  // Tutup saat klik di luar.
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open]);

  // Jaga opsi aktif tetap terlihat.
  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const openList = () => {
    if (disabled) return;
    if (!open) {
      const i = filtered.findIndex((o) => isSelected(o.value));
      setActive(i >= 0 ? i : firstEnabled(filtered, 0, 1, isDisabled));
      setOpen(true);
    }
  };

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const choose = (o: ComboboxOption | undefined) => {
    if (!o || isDisabled(o)) return;
    if (multiple) {
      setValues(isSelected(o.value) ? values.filter((v) => v !== o.value) : [...values, o.value]);
      setQuery("");
      if (closeOnSelect) close();
      else inputRef.current?.focus();
      return;
    }
    setValue(o.value);
    close();
  };

  const removeValue = (v: string) => setValues(values.filter((x) => x !== v));

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) return openList();
      setActive((a) => firstEnabled(filtered, a + 1, 1, isDisabled));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      setActive((a) => firstEnabled(filtered, a - 1, -1, isDisabled));
    } else if (e.key === "Home" && open) {
      e.preventDefault();
      setActive(firstEnabled(filtered, 0, 1, isDisabled));
    } else if (e.key === "End" && open) {
      e.preventDefault();
      setActive(firstEnabled(filtered, filtered.length - 1, -1, isDisabled));
    } else if (e.key === "Enter" && open) {
      e.preventDefault();
      choose(filtered[active]);
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      e.stopPropagation();
      close();
    } else if (e.key === "Backspace" && multiple && !query && values.length > 0) {
      removeValue(values[values.length - 1]);
    } else if (e.key === "Tab") {
      close();
    }
  };

  const showClear = isClearable && (multiple ? values.length > 0 : Boolean(value)) && !disabled;
  const activeId = open && filtered[active] ? `${listId}-${active}` : undefined;

  const inputProps = {
    id: inputId,
    type: "text",
    role: "combobox",
    "aria-label": label ? undefined : ariaLabel,
    "aria-expanded": open,
    "aria-controls": listId,
    "aria-autocomplete": (searchable ? "list" : "none") as "list" | "none",
    "aria-activedescendant": activeId,
    "aria-invalid": Boolean(error),
    "aria-required": required || undefined,
    autoComplete: "off",
    disabled,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!searchable) return;
      setQuery(e.target.value);
      setActive(0);
      if (!open) setOpen(true);
    },
    onFocus: openList,
    onClick: openList,
    onKeyDown,
  };

  return (
    <div ref={rootRef} className={[styles.wrapper, error && styles.hasError, className].filter(Boolean).join(" ")}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && <span className={styles.required}>*</span>}
        </label>
      )}

      <div className={styles.field}>
        {multiple ? (
          <div
            className={`${styles.control} ${styles[`control_${size}`]} ${open ? styles.controlOpen : ""} ${disabled ? styles.controlDisabled : ""}`}
            onMouseDown={(e) => {
              if (e.target !== inputRef.current) {
                e.preventDefault();
                inputRef.current?.focus();
              }
            }}
          >
            {selectedOptions.map((o) => (
              <span key={o.value} className={styles.chip}>
                <span className={styles.chipLabel}>{o.label}</span>
                <button
                  type="button"
                  className={styles.chipRemove}
                  aria-label={msg.removeItem(o.label)}
                  tabIndex={-1}
                  disabled={disabled}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => removeValue(o.value)}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </span>
            ))}
            <input ref={inputRef} {...inputProps} className={styles.inlineInput} readOnly={!searchable} placeholder={selectedOptions.length ? undefined : placeholder} value={query} />
          </div>
        ) : (
          <input
            ref={inputRef}
            {...inputProps}
            className={`${styles.input} ${styles[size]} ${searchable ? "" : styles.readonly}`}
            readOnly={!searchable}
            placeholder={selected && !open ? undefined : placeholder}
            value={searchable && open ? query : selected?.label ?? ""}
          />
        )}

        <div className={styles.actions}>
          {showClear && (
            <button
              type="button"
              className={styles.clear}
              aria-label={msg.clearSelection}
              tabIndex={-1}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                if (multiple) setValues([]);
                else setValue("");
                setQuery("");
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
          <span className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`} aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </div>

        {open && (
          <ul ref={listRef} id={listId} role="listbox" aria-label={label ?? ariaLabel} aria-multiselectable={multiple || undefined} className={styles.list}>
            {filtered.length === 0 ? (
              <li className={styles.empty} role="presentation">
                {emptyMessage}
              </li>
            ) : (
              filtered.map((o, i) => (
                <li
                  key={o.value}
                  id={`${listId}-${i}`}
                  data-index={i}
                  role="option"
                  aria-selected={isSelected(o.value)}
                  aria-disabled={isDisabled(o) || undefined}
                  className={[
                    styles.option,
                    i === active && styles.optionActive,
                    isSelected(o.value) && styles.optionSelected,
                    isDisabled(o) && styles.optionDisabled,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onMouseMove={() => !isDisabled(o) && setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(o)}
                >
                  <span>{o.label}</span>
                  {isSelected(o.value) && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </li>
              ))
            )}
          </ul>
        )}
      </div>

      {name && (multiple ? values.map((v) => <input key={v} type="hidden" name={name} value={v} />) : <input type="hidden" name={name} value={value} />)}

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

/** Cari indeks opsi aktif berikutnya (melompati yang disabled), berputar di ujung daftar. */
function firstEnabled(list: ComboboxOption[], from: number, dir: 1 | -1, isDisabled: (o: ComboboxOption) => boolean = (o) => Boolean(o.disabled)): number {
  if (list.length === 0) return 0;
  for (let step = 0; step < list.length; step++) {
    const i = (((from + dir * step) % list.length) + list.length) % list.length;
    if (!isDisabled(list[i])) return i;
  }
  return 0;
}

Combobox.displayName = "Combobox";
