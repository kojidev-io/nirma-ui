import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useOverlay } from "../../hooks/useOverlay";
import styles from "./Command.module.css";
import { useMessages } from "../../i18n";

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  /** Pintasan yang ditampilkan di kanan, mis. ["Ctrl", "N"] */
  shortcut?: string[];
  /** Kata kunci tambahan untuk pencarian */
  keywords?: string[];
  /** Nama grup; item dengan grup sama dikelompokkan */
  group?: string;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandItem[];
  placeholder?: string;
  emptyText?: string;
  /** Tombol pintasan global (dengan Ctrl/Cmd) untuk membuka/menutup; false untuk mematikan */
  hotkey?: string | false;
  /** Tutup palette setelah item dipilih */
  closeOnSelect?: boolean;
  className?: string;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function CommandPalette({
  open,
  onOpenChange,
  items,
  placeholder: placeholderProp,
  emptyText: emptyTextProp,
  hotkey = "k",
  closeOnSelect = true,
  className,
}: CommandPaletteProps) {
  const msg = useMessages();
  const placeholder = placeholderProp ?? msg.commandPlaceholder;
  const emptyText = emptyTextProp ?? msg.noResults;
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const baseId = useId();
  const panelRef = useOverlay({ open, onClose: () => onOpenChange(false) });

  useEffect(() => {
    if (!hotkey) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === hotkey.toLowerCase()) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [hotkey, open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return items;
    return items.filter((i) => norm([i.label, i.description ?? "", ...(i.keywords ?? [])].join(" ")).includes(q));
  }, [items, query]);

  // Kelompokkan sambil mempertahankan urutan datar untuk navigasi keyboard.
  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const i of filtered) {
      const g = i.group ?? "";
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(i);
    }
    return Array.from(map.entries());
  }, [filtered]);
  const flat = useMemo(() => groups.flatMap(([, g]) => g), [groups]);

  useEffect(() => {
    setActive((a) => Math.min(a, Math.max(flat.length - 1, 0)));
  }, [flat.length]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active, flat]);

  if (!open || typeof document === "undefined") return null;

  const run = (item: CommandItem | undefined) => {
    if (!item || item.disabled) return;
    item.onSelect?.();
    if (closeOnSelect) onOpenChange(false);
  };

  const step = (dir: 1 | -1) => {
    if (!flat.length) return;
    let next = active;
    for (let n = 0; n < flat.length; n++) {
      next = (next + dir + flat.length) % flat.length;
      if (!flat[next].disabled) break;
    }
    setActive(next);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); step(-1); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(Math.max(flat.length - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); run(flat[active]); }
  };

  const optionId = (id: string) => `${baseId}-${id}`;

  return createPortal(
    <div
      className={styles.overlay}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onOpenChange(false);
      }}
    >
      <div ref={panelRef} role="dialog" aria-modal="true" aria-label={msg.commandPalette} tabIndex={-1} className={[styles.panel, className].filter(Boolean).join(" ")}>
        <div className={styles.search}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls={`${baseId}-list`}
            aria-activedescendant={flat[active] ? optionId(flat[active].id) : undefined}
            aria-autocomplete="list"
            className={styles.input}
            value={query}
            placeholder={placeholder}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={onKeyDown}
          />
        </div>
        <div ref={listRef} id={`${baseId}-list`} role="listbox" className={styles.list}>
          {flat.length === 0 && <div className={styles.empty}>{emptyText}</div>}
          {groups.map(([group, groupItems]) => (
            <div key={group || "_"} role="group" aria-label={group || undefined}>
              {group && <div className={styles.groupLabel}>{group}</div>}
              {groupItems.map((item) => {
                const isActive = flat[active]?.id === item.id;
                return (
                  <div
                    key={item.id}
                    id={optionId(item.id)}
                    role="option"
                    aria-selected={isActive}
                    aria-disabled={item.disabled || undefined}
                    className={[styles.item, isActive && styles.active, item.disabled && styles.disabled].filter(Boolean).join(" ")}
                    onMouseMove={() => !item.disabled && setActive(flat.indexOf(item))}
                    onClick={() => run(item)}
                  >
                    {item.icon && <span className={styles.icon}>{item.icon}</span>}
                    <span className={styles.text}>
                      <span className={styles.label}>{item.label}</span>
                      {item.description && <span className={styles.desc}>{item.description}</span>}
                    </span>
                    {item.shortcut && (
                      <span className={styles.shortcut}>
                        {item.shortcut.map((k) => (
                          <kbd key={k} className={styles.kbd}>{k}</kbd>
                        ))}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <div className={styles.footer} aria-hidden="true">
          <span><kbd className={styles.kbd}>↑</kbd> <kbd className={styles.kbd}>↓</kbd> navigasi</span>
          <span><kbd className={styles.kbd}>↵</kbd> pilih</span>
          <span><kbd className={styles.kbd}>Esc</kbd> tutup</span>
        </div>
      </div>
    </div>,
    document.body
  );
}

CommandPalette.displayName = "CommandPalette";
