import { useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  ColorPicker,
  Combobox,
  Input,
  SegmentedControl,
  Slider,
  Switch,
  THEME_LIMITS,
  THEME_NAMES,
  THEME_SHADOWS,
  ThemeProvider,
  createTheme,
  generateTheme,
  themeToCss,
  themes,
  type ThemeColors,
  type ThemeConfig,
  type ThemeFont,
} from "@kojidev-io/nirma-ui";
import { CodeEditor } from "../components/CodeEditor";
import { useT } from "../i18n";
import styles from "./ThemePages.module.css";

export const CUSTOM_THEME_KEY = "custom_theme";

/** Tema tersimpan dilewatkan ke `createTheme` supaya isi localStorage yang rusak tidak merusak halaman. */
export function readCustomTheme(): ThemeConfig | null {
  try {
    const raw = localStorage.getItem(CUSTOM_THEME_KEY);
    return raw ? createTheme(themes.light, JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function Header({ title, desc }: { title: string; desc: string }) {
  const t = useT();
  return (
    <>
      <div className="breadcrumb">{t("Themes")} / {title}</div>
      <header className="page-header">
        <h1 className="page-title">{title}</h1>
        <p className="page-desc">{desc}</p>
      </header>
    </>
  );
}

function Preview({ theme }: { theme: ThemeConfig }) {
  const t = useT();
  return (
    <ThemeProvider theme={theme} scoped className={styles.preview}>
      <Card>
        <CardHeader>
          <CardTitle>{t("Judul kartu")}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={styles.stack}>
            <p className={styles.text}>{t("Contoh tampilan komponen dengan tema ini.")}</p>
            <div className={styles.row}>
              <Badge variant="primary">primary</Badge>
              <Badge variant="success">success</Badge>
              <Badge variant="warning">warning</Badge>
              <Badge variant="danger">danger</Badge>
            </div>
            <Input aria-label={t("Nama")} placeholder={t("Nama")} />
            <div className={styles.row}>
              <Switch label={t("Notifikasi")} defaultChecked />
              <Checkbox label={t("Saya setuju")} defaultChecked />
            </div>
            <Alert variant="success">{t("Perubahan tersimpan.")}</Alert>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="ghost">{t("Batal")}</Button>
          <Button variant="secondary">{t("Ubah")}</Button>
          <Button>{t("Simpan")}</Button>
          <Button variant="danger">{t("Hapus")}</Button>
        </CardFooter>
      </Card>
    </ThemeProvider>
  );
}

export function ThemeGalleryPage({
  active,
  onSelect,
  onEdit,
}: {
  active: string;
  onSelect: (name: string) => void;
  onEdit: (theme: ThemeConfig) => void;
}) {
  const t = useT();
  return (
    <div>
      <Header title={t("Tema")} desc={t("Setiap tema punya warna, radius, padding, tinggi kontrol, border, bayangan, dan font sendiri.")} />
      <div className="section-block">
        <h2 className="section-heading">{t("Cara pakai")}</h2>
        <CodeEditor
          language="tsx"
          filename="App.tsx"
          code={`import "@kojidev-io/nirma-ui/styles.css";
import { ThemeProvider } from "@kojidev-io/nirma-ui";

export default function App() {
  return <ThemeProvider theme="batik">...</ThemeProvider>;
}

// Tanpa JavaScript: import "@kojidev-io/nirma-ui/themes.css";
// lalu tulis <html data-theme="batik">`}
        />
      </div>
      <div className={styles.gallery}>
        {THEME_NAMES.map((name) => (
          <section key={name} className={styles.item}>
            <div className={styles.itemBar}>
              <h2 className="section-heading">{name}</h2>
              <div className={styles.row}>
                <Button size="sm" variant="ghost" onClick={() => onEdit(createTheme(themes[name], { name: `${name}-custom` }))}>
                  {t("Ubah")}
                </Button>
                <Button size="sm" variant={active === name ? "secondary" : "primary"} aria-pressed={active === name} onClick={() => onSelect(name)}>
                  {active === name ? t("Dipakai") : t("Pakai")}
                </Button>
              </div>
            </div>
            <Preview theme={themes[name]} />
          </section>
        ))}
      </div>
    </div>
  );
}

const COLOR_KEYS: (keyof ThemeColors)[] = [
  "primary", "secondary", "accent", "base100", "base200", "content", "info", "success", "warning", "danger",
];
const FONTS: ThemeFont[] = ["inter", "grotesk", "system", "rounded", "serif", "mono"];
/** Slider radius berhenti di 32px; nilai di atas itu (pill, 999) ditampilkan di ujung kanan. */
const PILL_STEP = 32;

/** Slider design system; nilai terformat ditaruh di label karena `showValue` hanya menampilkan angka mentah. */
function Range({ label, value, min, max, step, onChange, format = String }: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
}) {
  return (
    <Slider label={`${label}: ${format(value)}`} value={Math.min(value, max)} min={min} max={max} step={step} onValueChange={onChange} />
  );
}

function Choice<T extends string>({ label, value, options, onChange }: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <Combobox
      size="sm"
      searchable={false}
      isClearable={false}
      label={label}
      value={value}
      onValueChange={(v) => onChange(v as T)}
      options={options.map((o) => ({ value: o, label: o }))}
    />
  );
}

export function ThemeGeneratorPage({ initial, onApply }: { initial: ThemeConfig; onApply: (theme: ThemeConfig) => void }) {
  const t = useT();
  const [draft, setDraft] = useState<ThemeConfig>(() => createTheme(initial));
  const set = (patch: Partial<ThemeConfig>) => setDraft((prev) => ({ ...prev, ...patch }));
  const setRadius = (key: keyof ThemeConfig["radius"], value: number) =>
    setDraft((prev) => ({ ...prev, radius: { ...prev.radius, [key]: value === PILL_STEP && key !== "box" ? 999 : value } }));
  const px = (v: number) => (v >= 999 ? "pill" : `${v}px`);
  const percent = (v: number) => `${Math.round(v * 100)}%`;

  return (
    <div>
      <Header title={t("Theme generator")} desc={t("Rancang tema sendiri atau acak, lihat hasilnya langsung, lalu salin kodenya. Kontras teks dijaga otomatis.")} />
      <div className={styles.toolbar}>
        <Button onClick={() => setDraft(generateTheme())}>{t("Acak tema")}</Button>
        <Button variant="secondary" onClick={() => onApply(draft)}>{t("Terapkan ke seluruh halaman")}</Button>
      </div>

      <div className={styles.builder}>
        <div className={styles.stack}>
          <SegmentedControl
            aria-label={t("Mode")}
            fullWidth
            value={draft.scheme}
            onValueChange={(v) => set({ scheme: v as ThemeConfig["scheme"] })}
            options={[
              { value: "light", label: t("Light") },
              { value: "dark", label: t("Night") },
            ]}
          />

          <h2 className="section-heading">{t("Warna")}</h2>
          <div className={styles.colors}>
            {COLOR_KEYS.map((key) => (
              <ColorPicker
                key={key}
                size="sm"
                label={key}
                value={draft.colors[key]}
                onChange={(value) => setDraft((prev) => ({ ...prev, colors: { ...prev.colors, [key]: value } }))}
              />
            ))}
          </div>

          <h2 className="section-heading">{t("Bentuk & jarak")}</h2>
          <Range label={t("Radius selector")} value={draft.radius.selector} min={0} max={PILL_STEP} step={1} format={px} onChange={(v) => setRadius("selector", v)} />
          <Range label={t("Radius field")} value={draft.radius.field} min={0} max={PILL_STEP} step={1} format={px} onChange={(v) => setRadius("field", v)} />
          <Range label={t("Radius box")} value={draft.radius.box} min={0} max={THEME_LIMITS.box[1]} step={1} format={px} onChange={(v) => setRadius("box", v)} />
          <Range label={t("Padding & margin")} value={draft.space} min={THEME_LIMITS.space[0]} max={THEME_LIMITS.space[1]} step={0.05} format={percent} onChange={(space) => set({ space })} />
          <Range label={t("Tinggi kontrol")} value={draft.size} min={THEME_LIMITS.size[0]} max={THEME_LIMITS.size[1]} step={0.05} format={percent} onChange={(size) => set({ size })} />
          <Range label={t("Tebal border")} value={draft.border} min={0} max={THEME_LIMITS.border[1]} step={1} format={px} onChange={(border) => set({ border })} />
          <Range label={t("Tebal huruf tombol")} value={draft.fontWeight} min={THEME_LIMITS.fontWeight[0]} max={THEME_LIMITS.fontWeight[1]} step={100} onChange={(fontWeight) => set({ fontWeight })} />
          <Choice label={t("Bayangan")} value={draft.shadow} options={THEME_SHADOWS} onChange={(shadow) => set({ shadow })} />
          <Choice label={t("Font")} value={draft.font} options={FONTS} onChange={(font) => set({ font })} />
        </div>

        <div className={styles.stack}>
          <h2 className="section-heading">{t("Preview")}: {draft.name}</h2>
          <Preview theme={draft} />
          <h2 className="section-heading">{t("Ekspor")}</h2>
          <CodeEditor
            language="tsx"
            filename="theme.ts"
            code={`import { createTheme, themes } from "@kojidev-io/nirma-ui";

export const myTheme = createTheme(themes.light, ${JSON.stringify(draft, ["name", "scheme", "colors", ...COLOR_KEYS, "radius", "selector", "field", "box", "space", "size", "border", "shadow", "font", "fontWeight"], 2)});

// <ThemeProvider theme={myTheme}>`}
          />
          <CodeEditor language="css" filename="theme.css" code={themeToCss(draft)} />
        </div>
      </div>
    </div>
  );
}
