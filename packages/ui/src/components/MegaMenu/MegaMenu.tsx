import React, { useEffect, useId, useRef, useState } from "react";
import styles from "./MegaMenu.module.css";

export interface MegaMenuLink {
  /** Teks tautan */
  label: React.ReactNode;
  /** Penjelasan singkat di bawah teks */
  description?: React.ReactNode;
  /** Ikon di kiri */
  icon?: React.ReactNode;
  /** Tujuan tautan; tanpa `href` dirender sebagai tombol */
  href?: string;
  /** Dipanggil saat tautan diklik */
  onClick?: () => void;
}

export interface MegaMenuSection {
  /** Judul kolom */
  title?: React.ReactNode;
  /** Daftar tautan di kolom ini */
  links: MegaMenuLink[];
}

export interface MegaMenuItem {
  /** Teks di bar */
  label: React.ReactNode;
  /** Jika diisi (tanpa `sections`), item berupa tautan biasa */
  href?: string;
  /** Kolom isi panel; jika diisi, item membuka panel lebar */
  sections?: MegaMenuSection[];
  /** Konten sorotan opsional di kolom terakhir panel */
  featured?: React.ReactNode;
}

export interface MegaMenuProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  /** Daftar item navigasi */
  items: MegaMenuItem[];
  /** Buka panel saat hover (selain klik / keyboard) */
  openOnHover?: boolean;
}

const Chevron = () => (
  <span className={styles.chevron} aria-hidden="true">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </span>
);

export const MegaMenu = React.forwardRef<HTMLElement, MegaMenuProps>(({ items, openOnHover = true, className, ...props }, ref) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const triggers = useRef<(HTMLElement | null)[]>([]);
  const baseId = useId();

  const setRefs = (el: HTMLElement | null) => {
    rootRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = el;
  };

  useEffect(() => {
    if (openIndex === null) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpenIndex(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [openIndex]);

  const move = (from: number, dir: 1 | -1) => {
    const next = (from + dir + items.length) % items.length;
    triggers.current[next]?.focus();
  };

  return (
    <nav
      ref={setRefs}
      className={[styles.nav, className].filter(Boolean).join(" ")}
      onMouseLeave={() => openOnHover && setOpenIndex(null)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && openIndex !== null) {
          e.stopPropagation();
          const i = openIndex;
          setOpenIndex(null);
          triggers.current[i]?.focus();
        }
      }}
      {...props}
    >
      <ul className={styles.list}>
        {items.map((item, i) => {
          const hasPanel = Boolean(item.sections && item.sections.length > 0);
          const isOpen = openIndex === i;
          const panelId = `${baseId}-panel-${i}`;
          const arrowKeys = (e: React.KeyboardEvent) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              move(i, 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              move(i, -1);
            }
          };
          return (
            <li key={i} onMouseEnter={() => openOnHover && setOpenIndex(hasPanel ? i : null)}>
              {hasPanel ? (
                <button
                  ref={(el) => {
                    triggers.current[i] = el;
                  }}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? panelId : undefined}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  onKeyDown={(e) => {
                    arrowKeys(e);
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setOpenIndex(i);
                      requestAnimationFrame(() => document.getElementById(panelId)?.querySelector<HTMLElement>("a, button")?.focus());
                    }
                  }}
                >
                  {item.label}
                  <Chevron />
                </button>
              ) : (
                <a
                  ref={(el) => {
                    triggers.current[i] = el;
                  }}
                  href={item.href}
                  className={styles.link}
                  onKeyDown={arrowKeys}
                >
                  {item.label}
                </a>
              )}
              {hasPanel && isOpen && (
                <div
                  id={panelId}
                  className={styles.panel}
                  style={{ "--mega-columns": item.sections!.length + (item.featured ? 1 : 0) } as React.CSSProperties}
                >
                  {item.sections!.map((section, s) => (
                    <div key={s} className={styles.section}>
                      {section.title && <h3 className={styles.sectionTitle}>{section.title}</h3>}
                      {section.links.map((link, l) => {
                        const content = (
                          <>
                            {link.icon && (
                              <span className={styles.itemIcon} aria-hidden="true">
                                {link.icon}
                              </span>
                            )}
                            <span className={styles.itemText}>
                              <span className={styles.itemLabel}>{link.label}</span>
                              {link.description && <span className={styles.itemDesc}>{link.description}</span>}
                            </span>
                          </>
                        );
                        const close = () => {
                          link.onClick?.();
                          setOpenIndex(null);
                        };
                        return link.href ? (
                          <a key={l} href={link.href} className={styles.item} onClick={close}>
                            {content}
                          </a>
                        ) : (
                          <button key={l} type="button" className={styles.item} onClick={close}>
                            {content}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                  {item.featured && <div className={styles.featured}>{item.featured}</div>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
});

MegaMenu.displayName = "MegaMenu";
