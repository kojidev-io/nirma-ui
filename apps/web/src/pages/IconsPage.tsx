import { Pick, Range, Text } from "../components/Controls";
import { useDeferredValue, useMemo, useState } from "react";
import { icons } from "lucide-react";
import { CodeEditor } from "../components/CodeEditor";
import { useT } from "../i18n";

const PAGE_SIZE = 240;
const SIZES = [16, 20, 24, 32, 48] as const;

const toKebab = (name: string) =>
  name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Za-z])([0-9])/g, "$1-$2")
    .toLowerCase();

const ALL = Object.entries(icons)
  .map(([name, Icon]) => ({ name, kebab: toKebab(name), Icon }))
  .sort((a, b) => a.name.localeCompare(b.name));

function copyText(text: string) {
  try {
    void navigator.clipboard?.writeText(text);
  } catch {
    /* clipboard unavailable */
  }
}

function CopyRow({ label, text }: { label: string; text: string }) {
  const t = useT();
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="icon-copy-row"
      onClick={() => {
        copyText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      <span className="icon-copy-label">{label}</span>
      <code>{text}</code>
      <span className="icon-copy-state">{done ? t("Tersalin") : t("Salin")}</span>
    </button>
  );
}

export default function IconsPage() {
  const t = useT();
  const [query, setQuery] = useState("");
  const [size, setSize] = useState<(typeof SIZES)[number]>(24);
  const [stroke, setStroke] = useState(1.5);
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState("Search");
  const deferred = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferred.trim().toLowerCase().replace(/\s+/g, "-");
    return q ? ALL.filter((i) => i.kebab.includes(q)) : ALL;
  }, [deferred]);

  const shown = filtered.slice(0, limit);
  const current = ALL.find((i) => i.name === selected) ?? ALL[0];
  const Current = current.Icon;

  return (
    <div>
      <div className="breadcrumb">{t("Docs / Icons")}</div>
      <header className="page-header">
        <h1 className="page-title">{t("Icons")}</h1>
        <p className="page-desc">
          {t("Ikon Lucide: ringan, konsisten, dan tree-shakable. Hanya ikon yang diimpor yang masuk ke bundle. Klik ikon untuk menyalin impor atau JSX-nya.")}
        </p>
      </header>

      <div className="section-block">
        <h2 className="section-heading">{t("Penggunaan")}</h2>
        <CodeEditor
          language="tsx"
          code={`pnpm add lucide-react

import { Search, Plus } from "lucide-react";
import { Button, Input } from "@kojidev-io/nirma-ui";

<Input leftIcon={<Search size={16} strokeWidth={1.5} />} placeholder="Search" />
<Button leftIcon={<Plus size={16} strokeWidth={1.5} />}>Add</Button>`}
        />
        <p className="token-note">{t("Sesuai token desain: garis 1.5px, ukuran 16 atau 20px, mengikuti warna teks (currentColor).")}</p>
      </div>

      <div className="section-block">
        <h2 className="section-heading">
          {t("Semua ikon")} <span className="icon-count">{filtered.length.toLocaleString()}</span>
        </h2>

        <div className="icon-toolbar">
          <Text
            type="search"
            className="icon-search"
            placeholder={t("Cari ikon... (mis. arrow, user, calendar)")}
            aria-label={t("Cari ikon")}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(PAGE_SIZE);
            }}
          />
          <div className="tool-group">
            <label>{t("Ukuran:")}</label>
            <Pick aria-label={t("Ukuran:")} className="select-control" value={size} onChange={(e) => setSize(Number(e.target.value) as (typeof SIZES)[number])}>
              {SIZES.map((s) => (
                <option key={s} value={s}>
                  {s}px
                </option>
              ))}
            </Pick>
          </div>
          <div className="tool-group">
            <label>{t("Garis:")} {stroke}</label>
            <Range aria-label={t("Garis:")}  min={0.5} max={3} step={0.25} value={stroke} onChange={(e) => setStroke(Number(e.target.value))} />
          </div>
        </div>

        <div className="icon-detail">
          <div className="icon-detail-preview">
            <Current size={48} strokeWidth={stroke} />
          </div>
          <div className="icon-detail-copy">
            <strong>{current.name}</strong>
            <CopyRow label="import" text={`import { ${current.name} } from "lucide-react";`} />
            <CopyRow label="JSX" text={`<${current.name} size={${size}} strokeWidth={${stroke}} />`} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="token-note">{t("Tidak ada ikon yang cocok.")}</p>
        ) : (
          <div className="icon-grid" role="list">
            {shown.map(({ name, kebab, Icon }) => (
              <button
                key={name}
                type="button"
                role="listitem"
                className={`icon-cell ${name === selected ? "active" : ""}`}
                title={name}
                onClick={() => {
                  setSelected(name);
                  copyText(`import { ${name} } from "lucide-react";`);
                }}
              >
                <Icon size={size} strokeWidth={stroke} aria-hidden="true" />
                <span>{kebab}</span>
              </button>
            ))}
          </div>
        )}

        {limit < filtered.length && (
          <button type="button" className="icon-more" onClick={() => setLimit((l) => l + PAGE_SIZE)}>
            {t("Tampilkan lebih banyak")} ({(filtered.length - limit).toLocaleString()})
          </button>
        )}
      </div>
    </div>
  );
}
