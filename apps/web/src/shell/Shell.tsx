import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  Button,
  Combobox,
  CommandPalette,
  Popover,
  SegmentedControl,
  THEME_NAMES,
} from "@kojidev-io/nirma-ui";
import { ArrowUpRight, ChevronDown, ChevronRight, Contrast, Menu, Search } from "lucide-react";
import { LOCALES, LOCALE_LABEL, useLocaleState, useT, type Locale } from "../i18n";
import { USAGE } from "../i18n/entries.usage";
import { Changelog, Usage } from "./PageExtra";
import { Footer } from "./Footer";
import "./shell.css";

export interface NavPage {
  id: string;
  name: string;
  status?: "ready" | "soon";
}

export interface NavSection {
  id: string;
  label: string;
  desc: string;
  /** Halaman yang dibuka saat judul bagian diklik. */
  overview: string;
  groups: { category: string; items: NavPage[] }[];
}

export interface ShellProps {
  pageId: string;
  sections: NavSection[];
  onNavigate: (id: string) => void;
  theme: string;
  hasCustomTheme: boolean;
  onThemeChange: (theme: string) => void;
  font: string;
  onFontChange: (font: string) => void;
  version: string;
  children: ReactNode;
}

const hasPage = (section: NavSection, id: string) =>
  section.overview === id || section.groups.some((g) => g.items.some((i) => i.id === id));

function ThemeMenu(props: Pick<ShellProps, "theme" | "hasCustomTheme" | "onThemeChange" | "font" | "onFontChange">) {
  const t = useT();
  const { locale, setLocale } = useLocaleState();
  return (
    <Popover
      placement="bottom-end"
      content={
        <div className="theme-menu">
          <SegmentedControl
            aria-label={t("Pilih mode tampilan")}
            fullWidth
            value={props.theme}
            onValueChange={props.onThemeChange}
            options={[
              { value: "light", label: t("Light") },
              { value: "dark", label: t("Night") },
            ]}
          />
          <Combobox
            size="sm"
            searchable={false}
            isClearable={false}
            label={t("Tema")}
            value={props.theme}
            onValueChange={props.onThemeChange}
            options={[
              ...THEME_NAMES.map((name) => ({ value: name as string, label: name })),
              ...(props.hasCustomTheme ? [{ value: "custom", label: t("Tema saya") }] : []),
            ]}
          />
          <Combobox
            size="sm"
            searchable={false}
            isClearable={false}
            label={t("Bahasa")}
            value={locale}
            onValueChange={(v) => setLocale(v as Locale)}
            options={LOCALES.map((l) => ({ value: l, label: LOCALE_LABEL[l].native }))}
          />
          <Combobox
            size="sm"
            searchable={false}
            isClearable={false}
            label={t("Font")}
            value={props.font}
            onValueChange={props.onFontChange}
            options={[
              { value: "host", label: t("Font tema") },
              { value: "system", label: "System UI" },
            ]}
          />
        </div>
      }
    >
      <Button variant="ghost">
        <Contrast size={16} aria-hidden="true" /> {t("Tema")}
      </Button>
    </Popover>
  );
}

function Tree({ sections, pageId, onNavigate }: Pick<ShellProps, "sections" | "pageId" | "onNavigate">) {
  const t = useT();
  const activeId = sections.find((s) => hasPage(s, pageId))?.id;
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <ul className="tree">
      {sections.map((section) => {
        const expanded = open[section.id] ?? section.id === activeId;
        return (
          <li key={section.id}>
            <div className={`tree-row ${section.overview === pageId ? "active" : ""}`}>
              <button
                type="button"
                className="tree-toggle"
                aria-expanded={expanded}
                aria-label={t("Buka atau tutup {name}", { name: section.label })}
                onClick={() => setOpen((o) => ({ ...o, [section.id]: !expanded }))}
              >
                {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
              <button
                type="button"
                className="tree-link"
                onClick={() => {
                  setOpen((o) => ({ ...o, [section.id]: true }));
                  onNavigate(section.overview);
                }}
              >
                {section.label}
              </button>
            </div>
            {expanded &&
              section.groups.map((group) => (
                <div key={group.category}>
                  {section.groups.length > 1 && <div className="tree-group">{group.category}</div>}
                  <ul className="tree">
                    {group.items.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#/${item.id}`}
                          className={`tree-row tree-leaf ${item.id === pageId ? "active" : ""}`}
                          aria-current={item.id === pageId ? "page" : undefined}
                        >
                          <span>{item.name}</span>
                          {item.status === "soon" && <span className="tree-badge">{t("Soon")}</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Tab halaman komponen dan daftar isi dibaca dari DOM halaman, sehingga puluhan halaman komponen
 * yang sudah ada tidak perlu diubah satu per satu.
 */
type View = "examples" | "usage" | "api" | "changelog";

function usePageOutline(main: HTMLElement | null, pageId: string, pageName: string, locale: string) {
  const t = useT();
  const [view, setView] = useState<View>("examples");
  const [slots, setSlots] = useState<{ tabs: HTMLElement; extra: HTMLElement; hasApi: boolean } | null>(null);
  const [headings, setHeadings] = useState<HTMLElement[]>([]);

  useEffect(() => setView("examples"), [pageId]);

  useEffect(() => {
    const header = main?.querySelector(".page-header");
    if (!main || !header || !USAGE[pageId]) return;
    const tabs = document.createElement("div");
    const extra = document.createElement("div");
    extra.className = "page-extra";
    header.after(tabs);
    main.append(extra);
    setSlots({ tabs, extra, hasApi: Boolean(main.querySelector(".api-reference")) });
    return () => {
      tabs.remove();
      extra.remove();
      setSlots(null);
    };
  }, [main, pageId]);

  useEffect(() => {
    if (!main) return;
    main.dataset.view = view;
    const frame = requestAnimationFrame(() => {
      const found = Array.from(main.querySelectorAll<HTMLElement>("h2.section-heading, h3.api-component")).filter(
        (h) => h.getClientRects().length > 0,
      );
      setHeadings(found);
    });
    return () => cancelAnimationFrame(frame);
  }, [main, pageId, view, locale]);

  const labels: Record<View, string> = {
    examples: t("Contoh"),
    usage: t("Pemakaian"),
    api: t("API Reference"),
    changelog: t("Changelog"),
  };
  const views: View[] = slots?.hasApi ? ["examples", "usage", "api", "changelog"] : ["examples", "usage", "changelog"];

  const portals = slots && (
    <>
      {createPortal(
        <div className="page-tabs" role="tablist">
          {views.map((v) => (
            <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => setView(v)}>
              {labels[v]}
            </button>
          ))}
        </div>,
        slots.tabs,
      )}
      {USAGE[pageId] && view === "usage" && createPortal(<Usage id={pageId} />, slots.extra)}
      {view === "changelog" && createPortal(<Changelog name={pageName} />, slots.extra)}
    </>
  );

  return { portals, headings };
}

export function Shell(props: ShellProps) {
  const { pageId, sections, onNavigate, version, children } = props;
  const t = useT();
  const { locale } = useLocaleState();
  const [main, setMain] = useState<HTMLElement | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const pageName = sections.flatMap((x) => x.groups.flatMap((g) => g.items)).find((i) => i.id === pageId)?.name ?? pageId;
  const { portals, headings } = usePageOutline(main, pageId, pageName, locale);
  const landing = pageId === "home";

  useEffect(() => setDrawer(false), [pageId]);

  const commands = sections.flatMap((section) =>
    section.groups.flatMap((group) =>
      group.items.map((item) => ({
        id: item.id,
        label: item.name,
        group: section.label,
        onSelect: () => onNavigate(item.id),
      })),
    ),
  );

  return (
    <div className="shell" data-landing={landing || undefined}>
      <header className="shell-header">
        <button type="button" className="shell-burger" aria-label={t("Buka navigasi")} aria-expanded={drawer} onClick={() => setDrawer((d) => !d)}>
          <Menu size={20} />
        </button>
        <a href="#/home" className="shell-brand">
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span>NirmaUI</span>
          <span className="shell-version">v{version}</span>
        </a>
        {landing && (
          <nav className="shell-links" aria-label={t("Bagian")}>
            <a href="#/components">{t("Komponen")}</a>
            <a href="#/foundations">{t("Foundations")}</a>
            <a href="#/themes">{t("Tema")}</a>
          </nav>
        )}
        <div className="shell-nav">
          {!landing && <a href="#/installation" aria-current="page">{t("Design system")}</a>}
          <Button variant="ghost" onClick={() => setSearch(true)}>
            <Search size={16} aria-hidden="true" /> <span className="hide-narrow">{t("Cari")}</span>
          </Button>
          <ThemeMenu {...props} />
          {landing && <a href="#/installation" className="shell-cta">{t("Mulai memakai")} <ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
      </header>

      <aside className={`shell-side ${drawer ? "open" : ""}`}>
        <Tree sections={sections} pageId={pageId} onNavigate={onNavigate} />
      </aside>
      {drawer && <div className="shell-scrim" aria-hidden="true" onClick={() => setDrawer(false)} />}

      <div className="shell-body">
        <div className="shell-columns">
          <main ref={setMain} className="doc">
            {children}
          </main>
          {!landing && headings.length > 1 && (
            <nav className="toc" aria-label={t("Daftar isi")}>
              <strong>{t("Daftar isi")}</strong>
              {headings.map((h, i) => (
                <button key={i} type="button" data-level={h.tagName} onClick={() => h.scrollIntoView({ behavior: "smooth", block: "start" })}>
                  {h.querySelector("code")?.textContent ?? h.textContent}
                </button>
              ))}
            </nav>
          )}
        </div>
        <Footer sections={sections} wordmark={landing} />
      </div>
      {portals}
      <CommandPalette open={search} onOpenChange={setSearch} items={commands} placeholder={t("Cari halaman...")} />
    </div>
  );
}
