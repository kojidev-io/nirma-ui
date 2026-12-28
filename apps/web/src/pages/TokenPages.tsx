import { Text } from "../components/Controls";
import { useEffect, useState, type ReactNode } from "react";
import { useT } from "../i18n";

/** Reads a CSS custom property live, and re-reads it when the theme attribute flips. */
function useCssVar(name: string) {
  const [value, setValue] = useState("");
  useEffect(() => {
    const read = () => setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "style"] });
    return () => mo.disconnect();
  }, [name]);
  return value;
}

/** Nama tema yang sedang terpasang di <html>. */
function useThemeName() {
  const [name, setName] = useState(() => document.documentElement.dataset.theme ?? "light");
  useEffect(() => {
    const read = () => setName(document.documentElement.dataset.theme ?? "light");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);
  return name;
}

function TokenValue({ token }: { token: string }) {
  return <span className="token-value">{useCssVar(token)}</span>;
}

function copy(text: string) {
  try {
    void navigator.clipboard?.writeText(text);
  } catch {
    /* clipboard unavailable */
  }
}

function Header({ title, desc }: { title: string; desc: string }) {
  const t = useT();
  return (
    <>
      <div className="breadcrumb">{t("Foundations")} / {title}</div>
      <header className="page-header">
        <h1 className="page-title">{title}</h1>
        <p className="page-desc">{desc}</p>
      </header>
    </>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="section-block">
      <h2 className="section-heading">{title}</h2>
      {note && <p className="token-note">{note}</p>}
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- Colors */

function Swatch({ token, use }: { token: string; use: string }) {
  const t = useT();
  const value = useCssVar(token);
  return (
    <button type="button" className="token-swatch" onClick={() => copy(`var(${token})`)} title={t("Klik untuk menyalin var()")}>
      <span className="token-chip" style={{ background: `var(${token})` }} />
      <span className="token-meta">
        <code>{token}</code>
        <span className="token-value">{value}</span>
        <span className="token-use">{t(use)}</span>
      </span>
    </button>
  );
}

function SwatchGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="token-grid">
      {items.map(([token, u]) => (
        <Swatch key={token} token={token} use={u} />
      ))}
    </div>
  );
}

export function ColorsPage() {
  const t = useT();
  const theme = useThemeName();
  const builtin = theme === "light" || theme === "dark";
  return (
    <div>
      <Header
        title={t("Colors")}
        desc={t("Nilai di halaman ini dibaca langsung dari tema yang sedang aktif. Ganti tema atau pakai Theme generator, dan semuanya ikut berubah.")}
      />
      <p className="token-note">{t("Tema aktif:")}{" "}<code>{theme}</code></p>

      <Section title={t("Action")} note={t("Satu-satunya warna aksi: tombol primary, link, fokus, navigasi terpilih.")}>
        <SwatchGrid
          items={[
            ["--ui-primary", t("Tombol primary, link, fokus")],
            ["--ui-primary-hover", t("Hover tombol primary")],
            ["--ui-primary-active", t("Saat ditekan")],
            ["--ui-primary-fg", t("Teks di atas tombol primary")],
            ["--ui-primary-text", t("Link & teks aksi")],
            ["--ui-primary-subtle", t("Fill aksi lembut")],
            ["--ui-primary-ring", t("Halo fokus")],
          ]}
        />
      </Section>

      <Section title={t("Secondary & aksen")}>
        <SwatchGrid
          items={[
            ["--ui-secondary", t("Tombol secondary")],
            ["--ui-secondary-hover", t("Hover tombol secondary")],
            ["--ui-secondary-fg", t("Teks tombol secondary")],
            ["--brand-secondary", t("Aksen")],
            ["--ui-confirm-bg", t("Fill tombol konfirmasi")],
            ["--ui-confirm-fg", t("Teks tombol konfirmasi")],
          ]}
        />
      </Section>

      <Section title={t("Permukaan")}>
        <SwatchGrid
          items={[
            ["--bg-base", t("Latar halaman")],
            ["--bg-surface", t("Kartu, panel, field")],
            ["--bg-elevated", t("Dropdown, popover")],
            ["--bg-subtle", t("Area cekung, track")],
          ]}
        />
      </Section>

      <Section title={t("Ink & teks")}>
        <SwatchGrid
          items={[
            ["--text-primary", t("Teks utama")],
            ["--text-secondary", t("Teks sekunder")],
            ["--text-muted", t("Teks tersier")],
          ]}
        />
      </Section>

      <Section title={t("Hairlines")}>
        <SwatchGrid
          items={[
            ["--border-color", t("Border default")],
            ["--border-subtle", t("Pemisah lembut")],
            ["--border-strong", t("Border penekanan")],
          ]}
        />
      </Section>

      <Section title={t("Status")} note={t("Pill status memakai tiga warna dari satu hue: fill pucat, border menengah, teks gelap. Amber dan crimson tidak pernah dekoratif.")}>
        <SwatchGrid
          items={[
            ["--ui-success-subtle", t("Fill sukses")],
            ["--ui-success-border", t("Border sukses")],
            ["--ui-success", t("Teks / ikon sukses")],
            ["--ui-warning-subtle", t("Fill peringatan / draft")],
            ["--ui-warning-border", t("Border peringatan")],
            ["--ui-warning", t("Teks / ikon peringatan")],
            ["--ui-danger-subtle", t("Fill error / destruktif")],
            ["--ui-danger-border", t("Border error")],
            ["--ui-danger", t("Aksi & teks destruktif")],
            ["--ui-info-subtle", t("Fill info")],
            ["--ui-info-border", t("Border info")],
            ["--ui-info", t("Teks / ikon info")],
          ]}
        />
      </Section>

      <Section title={t("Warna data")} note={t("Dipisah dari warna antarmuka. Skor canvass berjalan dari dukungan kuat ke menolak keras; seri grafik memakai slot 1 sampai 8 berurutan, tidak pernah diurutkan ulang. Bila lebih dari dua seri, jangan hanya mengandalkan hue: beri label langsung.")}>
        <SwatchGrid
          items={[
            ["--score-1", t("Dukungan kuat")],
            ["--score-2", t("Condong mendukung")],
            ["--score-3", t("Ragu-ragu")],
            ["--score-4", t("Condong menolak")],
            ["--score-5", t("Menolak keras")],
            ["--chart-1", t("Seri 1")],
            ["--chart-2", t("Seri 2")],
            ["--chart-3", t("Seri 3")],
            ["--chart-4", t("Seri 4")],
            ["--chart-5", t("Seri 5")],
            ["--chart-6", t("Seri 6")],
            ["--chart-7", t("Seri 7")],
            ["--chart-8", t("Seri 8")],
          ]}
        />
      </Section>

      {builtin && (
        <Section title={t("Palet mentah")} note={t("Bahan dasar tema light dan dark. Di komponen, pakai token semantik di atas.")}>
          <SwatchGrid
            items={[
              ["--color-primary", t("Tombol primary, link, fokus")],
              ["--color-primary-soft", t("Fill aksi lembut")],
              ["--color-brand", t("Aksen")],
              ["--color-ink", t("Teks utama, garis struktural")],
              ["--color-slate", t("Teks sekunder, caption, heading tabel")],
              ["--color-well", t("Hover baris, track, field nonaktif")],
              ["--color-dark-background", t("Kanvas")],
              ["--color-dark-surface", t("Kartu")],
              ["--color-dark-primary", t("Link & aksen")],
              ["--color-dark-accent", t("Aksen")],
            ]}
          />
        </Section>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ Typography */

const SCALE: { name: string; token: string; size: string; weight: number; tracking?: string; sample: string; use: string }[] = [
  { name: "Display", token: "--text-display", size: "32px", weight: 500, tracking: "-0.02em", sample: "Pemilih terdaftar", use: "Judul halaman utama" },
  { name: "H1", token: "--text-headline", size: "24px", weight: 600, tracking: "-0.01em", sample: "Putaran door-knocking", use: "Judul halaman" },
  { name: "H2", token: "--text-section", size: "19px", weight: 600, sample: "Ringkasan wilayah", use: "Judul bagian" },
  { name: "H3", token: "--text-subhead", size: "16px", weight: 600, sample: "Relawan aktif", use: "Judul panel" },
  { name: "Body", token: "--text-body", size: "14px", weight: 400, sample: "Daftar ini menampilkan satu pemilih per baris.", use: "Teks utama UI, line-height 1.5" },
  { name: "Small", token: "--text-small", size: "13px", weight: 400, sample: "Diperbarui 12 menit lalu", use: "Teks pendukung" },
  { name: "Label", token: "--text-small", size: "13px", weight: 600, sample: "Simpan perubahan", use: "Tombol, label field" },
  { name: "Label small", token: "--text-overline", size: "11.5px", weight: 600, sample: "Status", use: "Heading tabel, pill status" },
];

const firstFamily = (stack: string) => stack.split(",")[0].replace(/["']/g, "");

export function TypographyPage() {
  const t = useT();
  const sans = useCssVar("--font-sans");
  const mono = useCssVar("--font-mono");
  return (
    <div>
      <Header title={t("Typography")} desc={t("Satu keluarga sans untuk seluruh UI dan satu mono khusus untuk kode dan identifier nyata. Heading satu warna dan satu bobot.")} />

      <Section title={t("Keluarga font")}>
        <div className="token-fonts">
          <div className="token-font-card">
            <div className="token-font-sample" style={{ fontFamily: "var(--font-sans)" }}>Aa</div>
            <div>
              <strong>{firstFamily(sans)}</strong>
              <p className="token-note">{t("UI aplikasi dan heading. Bobot 400, 500, 600.")}</p>
              <code>--font-sans / --font-display</code>
              <div className="token-value">{sans}</div>
            </div>
          </div>
          <div className="token-font-card">
            <div className="token-font-sample" style={{ fontFamily: "var(--font-mono)" }}>01</div>
            <div>
              <strong>{firstFamily(mono)}</strong>
              <p className="token-note">{t("Hanya untuk kode dan identifier nyata (nomor pemilih, kode distrik, timestamp) di 12px. Bukan untuk label, harga, atau dekorasi.")}</p>
              <code>--font-mono</code>
              <div className="token-value">{mono}</div>
            </div>
          </div>
        </div>
      </Section>

      <Section title={t("Skala")} note={t("Klik baris untuk menyalin token ukuran.")}>
        <div className="token-table">
          {SCALE.map((s) => (
            <button key={s.name} type="button" className="token-row" onClick={() => copy(`var(${s.token})`)}>
              <span className="token-row-meta">
                <strong>{s.name}</strong>
                <code>{s.token}</code>
                <span className="token-value">
                  {s.size} / {s.weight}
                  {s.tracking ? ` / ${s.tracking}` : ""}
                </span>
              </span>
              <span className="token-row-sample" style={{ fontSize: s.size, fontWeight: s.weight, letterSpacing: s.tracking, fontFamily: "var(--font-display)" }}>
                {t(s.sample)}
              </span>
              <span className="token-use">{t(s.use)}</span>
            </button>
          ))}
          <div className="token-row token-row-static">
            <span className="token-row-meta">
              <strong>{t("Code")}</strong>
              <code>--font-mono</code>
              <span className="token-value">12px / 400 / 0.01em</span>
            </span>
            <span className="token-row-sample" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.01em" }}>
              GSS E05013806 · 2026-11-18 09:42
            </span>
            <span className="token-use">{t("Identifier & timestamp")}</span>
          </div>
        </div>
      </Section>

      <Section title={t("Aturan")}>
        <ul className="token-rules">
          <li>{t("Bobot hanya 400, 500, 600. Tidak ada 700 ke atas.")}</li>
          <li>{t("Display dan H1 dirapatkan sedikit (-0.02em dan -0.01em). Heading satu warna dan satu bobot.")}</li>
          <li>{t("Semua teks sentence case, termasuk tombol, heading, dan heading tabel. Tidak ada huruf kapital ber-tracking sebagai gaya label.")}</li>
          <li>{t("Tidak ada eyebrow di atas heading, tidak ada frasa beraksen warna atau italik di dalam headline.")}</li>
          <li>{t("Di ponsel, setiap field input memakai teks 16px agar iOS tidak melakukan zoom.")}</li>
          <li>{t("Teks tidak pernah lebih terang dari")}{" "}<code>--color-subtle</code>.</li>
        </ul>
      </Section>
    </div>
  );
}

/* --------------------------------------------------------------- Spacing */

const SPACE = [
  ["--space-1", "4px", "Jarak ikon ke teks"],
  ["--space-2", "8px", "Unit dasar; antar elemen kecil"],
  ["--space-3", "12px", "Padding horizontal sel tabel"],
  ["--space-4", "16px", "Padding panel, antar field"],
  ["--space-6", "24px", "Gutter grid, antar bagian"],
  ["--space-8", "32px", "Antar grup"],
  ["--space-12", "48px", "Jeda bagian besar"],
  ["--space-16", "64px", "Margin luar di 1440px"],
  ["--space-24", "96px", "Jeda antar bagian halaman marketing"],
] as const;

export function SpacingPage() {
  const t = useT();
  return (
    <div>
      <Header title={t("Spacing & layout")} desc={t("Unit dasar 8px dengan langkah 4, 8, 12, 16, 24, 32, 48, 64, 96. Baris padat, satu baris tinggi.")} />
      <Section title={t("Skala spacing")} note={t("Klik baris untuk menyalin token.")}>
        <div className="token-table">
          {SPACE.map(([token, , use]) => (
            <button key={token} type="button" className="token-row token-row-compact" onClick={() => copy(`var(${token})`)}>
              <span className="token-row-meta">
                <code>{token}</code>
                <TokenValue token={token} />
              </span>
              <span className="token-bar" style={{ width: `var(${token})` }} />
              <span className="token-use">{t(use)}</span>
            </button>
          ))}
        </div>
      </Section>
      <Section title={t("Layout")}>
        <ul className="token-rules">
          <li>{t("Grid 12 kolom, gutter 24px, margin luar 64px di 1440px.")}</li>
          <li>{t("Kontrol setinggi 36px (32px untuk small, 44px untuk large). Di ponsel, target sentuh membesar ke 44px.")}</li>
          <li>{t("Di aplikasi, area dipisah hairline. Di situs marketing tidak ada hairline selebar penuh: bagian dipisah ruang dan well abu pucat.")}</li>
          <li>{t("Baris data satu baris tinggi, tanpa zebra; abu hanya saat hover.")}</li>
          <li>{t("Lebar kontainer maksimum")}{" "}<code>--container-max</code> 1280px.</li>
        </ul>
      </Section>
    </div>
  );
}

/* ------------------------------------------------- Radius & elevation */

const RADII = [
  ["--radius-xs", "4px", "Detail kecil: kbd, tag"],
  ["--radius-md", "8px", "Tombol, input, item menu"],
  ["--radius-lg", "12px", "Kartu, panel melayang, dialog"],
  ["--radius-full", "999px", "Pill status, avatar"],
] as const;

const SHADOWS = [
  ["--shadow-button", "Tombol", "Lift tipis; primary menambah tepi putih 14% di atas"],
  ["--shadow-1", "Level 1", "Kartu yang memerlukannya"],
  ["--shadow-2", "Level 2", "Dropdown, popover, kalender"],
  ["--shadow-3", "Level 3", "Dialog dan drawer di atas scrim 28%"],
] as const;

export function ShapePage() {
  const t = useT();
  return (
    <div>
      <Header title={t("Radius & elevation")} desc={t("Sudut membulat yang konsisten. Kedalaman hampir datar: hairline mengerjakan apa yang di tempat lain dikerjakan bayangan.")} />

      <Section title={t("Radius")}>
        <div className="token-boxes">
          {RADII.map(([token, , use]) => (
            <button key={token} type="button" className="token-box" onClick={() => copy(`var(${token})`)}>
              <span className="token-box-shape" style={{ borderRadius: `var(${token})` }} />
              <code>{token}</code>
              <TokenValue token={token} />
              <span className="token-use">{t(use)}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title={t("Elevation")} note={t("Bayangan selalu bertint ink, tidak pernah berwarna.")}>
        <div className="token-boxes">
          {SHADOWS.map(([token, name, use]) => (
            <button key={token} type="button" className="token-box" onClick={() => copy(`var(${token})`)}>
              <span className="token-box-shape token-box-elev" style={{ boxShadow: `var(${token})` }} />
              <strong>{t(name)}</strong>
              <code>{token}</code>
              <span className="token-use">{t(use)}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title={t("Fokus & ikon")}>
        <div className="token-focus-demo">
          <Text className="token-focus-input" placeholder={t("Fokuskan field ini")} aria-label={t("Contoh fokus")} />
          <p className="token-note">
            {t("Fokus adalah ring, bukan bayangan: tepi 1px biru Nirma dengan halo 3px")}{" "}<code>--color-focus-halo</code>{t(". Ikon memakai Lucide line 1.5px, ukuran 16 atau 20px, SVG inline dengan")}{" "}<code>currentColor</code>{t(". Tanpa icon font dan emoji.")}</p>
        </div>
      </Section>

      <Section title={t("Gerak")}>
        <ul className="token-rules">
          <li><code>--ease-standard</code> {t("cubic-bezier(0.2, 0, 0, 1) untuk transisi warna dan border (150ms).")}</li>
          <li><code>--ease-out-expo</code> {t("untuk panel yang masuk. Hormati")}{" "}<code>prefers-reduced-motion</code>.</li>
          <li>{t("Tidak ada gradient, glassmorphism, atau bayangan berwarna.")}</li>
        </ul>
      </Section>
    </div>
  );
}
