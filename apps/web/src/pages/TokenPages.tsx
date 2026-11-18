import { useEffect, useState, type ReactNode } from "react";

/** Reads a CSS custom property live, and re-reads it when the theme attribute flips. */
function useCssVar(name: string) {
  const [value, setValue] = useState("");
  useEffect(() => {
    const read = () => setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, [name]);
  return value;
}

function copy(text: string) {
  try {
    void navigator.clipboard?.writeText(text);
  } catch {
    /* clipboard unavailable */
  }
}

function Header({ title, desc }: { title: string; desc: string }) {
  return (
    <>
      <div className="breadcrumb">Docs / Design tokens / {title}</div>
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
  const value = useCssVar(token);
  return (
    <button type="button" className="token-swatch" onClick={() => copy(`var(${token})`)} title="Klik untuk menyalin var()">
      <span className="token-chip" style={{ background: `var(${token})` }} />
      <span className="token-meta">
        <code>{token}</code>
        <span className="token-value">{value}</span>
        <span className="token-use">{use}</span>
      </span>
    </button>
  );
}

function SwatchGrid({ items }: { items: [string, string][] }) {
  return (
    <div className="token-grid">
      {items.map(([t, u]) => (
        <Swatch key={t} token={t} use={u} />
      ))}
    </div>
  );
}

export function ColorsPage() {
  return (
    <div>
      <Header
        title="Colors"
        desc="Kanvas putih, teks navy. Warna hanya dipakai untuk dua hal: aksi (civic blue) dan status (forest, amber, crimson). Selain itu hanya ink dan putih."
      />

      <Section title="Action" note="Satu-satunya warna aksi: tombol primary, link, fokus, navigasi terpilih.">
        <SwatchGrid
          items={[
            ["--color-primary", "Tombol primary, link, fokus"],
            ["--color-primary-hover", "Hover tombol primary"],
            ["--color-primary-pressed", "Saat ditekan"],
            ["--color-primary-soft", "Tombol secondary, baris terpilih"],
            ["--color-on-primary-soft", "Teks di atas primary-soft"],
            ["--color-focus-halo", "Halo 3px pada ring fokus"],
          ]}
        />
      </Section>

      <Section title="Ink & teks" note="Teks tidak pernah hitam murni. Teks paling terang yang boleh di atas putih adalah --color-subtle (kontras 4.5:1); ink-400 ke bawah hanya untuk fill dan grafis.">
        <SwatchGrid
          items={[
            ["--color-ink", "Teks utama, garis struktural"],
            ["--color-ink-700", "Ink sekunder gelap"],
            ["--color-ink-600", "Teks ghost button"],
            ["--color-slate", "Teks sekunder, caption, heading tabel"],
            ["--color-subtle", "Teks paling terang di atas putih"],
            ["--color-ink-400", "Fill & grafis saja, bukan teks"],
            ["--color-ink-300", "Fill & grafis (mis. tanpa jawaban)"],
            ["--color-ink-200", "Fill & garis"],
            ["--color-ink-100", "Fill halus"],
            ["--color-well", "Hover baris, track, field nonaktif"],
          ]}
        />
      </Section>

      <Section title="Hairlines" note="Struktur digambar dengan garis 1px translusen, bukan bayangan atau band berwarna.">
        <SwatchGrid
          items={[
            ["--color-hairline", "Border default (ink 12%)"],
            ["--color-hairline-soft", "Pemisah lembut (ink 8%)"],
            ["--color-hairline-strong", "Di bawah heading tabel (ink 20%)"],
          ]}
        />
      </Section>

      <Section title="Brand" note="Forest: warna brand sekaligus status terkonfirmasi (contacted, active, paid up).">
        <SwatchGrid
          items={[
            ["--color-brand", "Brand, status terkonfirmasi"],
            ["--color-brand-dark", "Teks di atas brand-soft"],
            ["--color-brand-soft", "Fill tombol konfirmasi"],
          ]}
        />
      </Section>

      <Section title="Status" note="Pill status memakai tiga warna dari satu hue: fill pucat, border menengah, teks gelap. Amber dan crimson tidak pernah dekoratif.">
        <SwatchGrid
          items={[
            ["--color-success-bg", "Fill sukses"],
            ["--color-success-border", "Border sukses"],
            ["--color-success-text", "Teks sukses"],
            ["--color-warning-bg", "Fill peringatan / draft"],
            ["--color-warning-border", "Border peringatan"],
            ["--color-warning-text", "Teks peringatan"],
            ["--color-warning", "Ikon & aksen peringatan"],
            ["--color-danger-bg", "Fill error / destruktif"],
            ["--color-danger-border", "Border error"],
            ["--color-danger-text", "Teks error"],
            ["--color-danger", "Aksi destruktif"],
            ["--color-info-bg", "Fill info"],
            ["--color-info-border", "Border info"],
            ["--color-info-text", "Teks info"],
          ]}
        />
      </Section>

      <Section title="Warna data" note="Dipisah dari warna antarmuka. Skor canvass berjalan dari dukungan kuat ke menolak keras; seri grafik memakai slot 1 sampai 8 berurutan, tidak pernah diurutkan ulang. Bila lebih dari dua seri, jangan hanya mengandalkan hue: beri label langsung.">
        <SwatchGrid
          items={[
            ["--score-1", "Dukungan kuat"],
            ["--score-2", "Condong mendukung"],
            ["--score-3", "Ragu-ragu"],
            ["--score-4", "Condong menolak"],
            ["--score-5", "Menolak keras"],
            ["--chart-1", "Seri 1"],
            ["--chart-2", "Seri 2"],
            ["--chart-3", "Seri 3"],
            ["--chart-4", "Seri 4"],
            ["--chart-5", "Seri 5"],
            ["--chart-6", "Seri 6"],
            ["--chart-7", "Seri 7"],
            ["--chart-8", "Seri 8"],
          ]}
        />
      </Section>

      <Section title="Mode gelap" note="Permukaan makin terang saat naik: kanvas, kartu, lalu elevated. Tombol terisi tetap biru tua dengan teks putih; link dan aksen naik ke dark-primary.">
        <SwatchGrid
          items={[
            ["--color-dark-background", "Kanvas"],
            ["--color-dark-surface", "Kartu"],
            ["--color-dark-text", "Teks (bukan putih murni)"],
            ["--color-dark-muted", "Teks redup"],
            ["--color-dark-primary", "Link & aksen"],
          ]}
        />
      </Section>

      <Section title="Token semantik" note="Pakai token ini di komponen, bukan palet mentah. Nilainya otomatis berganti antara terang dan gelap (coba tombol Night).">
        <SwatchGrid
          items={[
            ["--bg-base", "Latar halaman"],
            ["--bg-surface", "Kartu, panel, field"],
            ["--bg-elevated", "Dropdown, popover"],
            ["--bg-subtle", "Area cekung, track"],
            ["--text-primary", "Teks utama"],
            ["--text-secondary", "Teks sekunder"],
            ["--text-muted", "Teks tersier"],
            ["--border-color", "Border default"],
            ["--border-subtle", "Pemisah lembut"],
            ["--border-strong", "Border penekanan"],
            ["--ui-primary", "Aksi utama"],
            ["--ui-primary-text", "Link & teks aksi"],
            ["--ui-primary-subtle", "Fill aksi lembut"],
            ["--ui-primary-ring", "Halo fokus"],
            ["--ui-success", "Teks / ikon sukses"],
            ["--ui-warning", "Teks / ikon peringatan"],
            ["--ui-danger", "Aksi & teks destruktif"],
            ["--ui-info", "Teks / ikon info"],
          ]}
        />
      </Section>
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

export function TypographyPage() {
  const sans = useCssVar("--font-sans");
  const mono = useCssVar("--font-mono");
  return (
    <div>
      <Header title="Typography" desc="Satu keluarga sans untuk seluruh UI dan satu mono khusus untuk kode dan identifier nyata. Heading satu warna dan satu bobot." />

      <Section title="Keluarga font">
        <div className="token-fonts">
          <div className="token-font-card">
            <div className="token-font-sample" style={{ fontFamily: "var(--font-sans)" }}>Aa</div>
            <div>
              <strong>Host Grotesk</strong>
              <p className="token-note">UI aplikasi dan heading. Bobot 400, 500, 600.</p>
              <code>--font-sans / --font-display</code>
              <div className="token-value">{sans}</div>
            </div>
          </div>
          <div className="token-font-card">
            <div className="token-font-sample" style={{ fontFamily: "var(--font-mono)" }}>01</div>
            <div>
              <strong>IBM Plex Mono</strong>
              <p className="token-note">Hanya untuk kode dan identifier nyata (nomor pemilih, kode distrik, timestamp) di 12px. Bukan untuk label, harga, atau dekorasi.</p>
              <code>--font-mono</code>
              <div className="token-value">{mono}</div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Skala" note="Klik baris untuk menyalin token ukuran.">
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
                {s.sample}
              </span>
              <span className="token-use">{s.use}</span>
            </button>
          ))}
          <div className="token-row token-row-static">
            <span className="token-row-meta">
              <strong>Code</strong>
              <code>--font-mono</code>
              <span className="token-value">12px / 400 / 0.01em</span>
            </span>
            <span className="token-row-sample" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.01em" }}>
              GSS E05013806 · 2026-11-18 09:42
            </span>
            <span className="token-use">Identifier & timestamp</span>
          </div>
        </div>
      </Section>

      <Section title="Aturan">
        <ul className="token-rules">
          <li>Bobot hanya 400, 500, 600. Tidak ada 700 ke atas.</li>
          <li>Display dan H1 dirapatkan sedikit (-0.02em dan -0.01em). Heading satu warna dan satu bobot.</li>
          <li>Semua teks sentence case, termasuk tombol, heading, dan heading tabel. Tidak ada huruf kapital ber-tracking sebagai gaya label.</li>
          <li>Tidak ada eyebrow di atas heading, tidak ada frasa beraksen warna atau italik di dalam headline.</li>
          <li>Di ponsel, setiap field input memakai teks 16px agar iOS tidak melakukan zoom.</li>
          <li>Teks tidak pernah lebih terang dari <code>--color-subtle</code>.</li>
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
  return (
    <div>
      <Header title="Spacing & layout" desc="Unit dasar 8px dengan langkah 4, 8, 12, 16, 24, 32, 48, 64, 96. Baris padat, satu baris tinggi." />
      <Section title="Skala spacing" note="Klik baris untuk menyalin token.">
        <div className="token-table">
          {SPACE.map(([t, px, use]) => (
            <button key={t} type="button" className="token-row token-row-compact" onClick={() => copy(`var(${t})`)}>
              <span className="token-row-meta">
                <code>{t}</code>
                <span className="token-value">{px}</span>
              </span>
              <span className="token-bar" style={{ width: `var(${t})` }} />
              <span className="token-use">{use}</span>
            </button>
          ))}
        </div>
      </Section>
      <Section title="Layout">
        <ul className="token-rules">
          <li>Grid 12 kolom, gutter 24px, margin luar 64px di 1440px.</li>
          <li>Kontrol setinggi 32px (28px untuk small, 40px untuk large). Di ponsel, target sentuh membesar ke 44px.</li>
          <li>Di aplikasi, area dipisah hairline. Di situs marketing tidak ada hairline selebar penuh: bagian dipisah ruang dan well abu pucat.</li>
          <li>Baris data satu baris tinggi, tanpa zebra; abu hanya saat hover.</li>
          <li>Lebar kontainer maksimum <code>--container-max</code> 1280px.</li>
        </ul>
      </Section>
    </div>
  );
}

/* ------------------------------------------------- Radius & elevation */

const RADII = [
  ["--radius-xs", "2px", "Input, chip"],
  ["--radius-sm", "4px", "Tombol"],
  ["--radius-md", "4px", "Kartu, panel"],
  ["--radius-lg", "6px", "Permukaan besar"],
  ["--radius-full", "999px", "Pill status, avatar"],
] as const;

const SHADOWS = [
  ["--shadow-button", "Tombol", "Lift tipis; primary menambah tepi putih 14% di atas"],
  ["--shadow-1", "Level 1", "Kartu yang memerlukannya"],
  ["--shadow-2", "Level 2", "Dropdown, popover, kalender"],
  ["--shadow-3", "Level 3", "Dialog dan drawer di atas scrim 28%"],
] as const;

export function ShapePage() {
  return (
    <div>
      <Header title="Radius & elevation" desc="Sudut kecil dan konsisten. Kedalaman hampir datar: hairline mengerjakan apa yang di tempat lain dikerjakan bayangan." />

      <Section title="Radius">
        <div className="token-boxes">
          {RADII.map(([t, px, use]) => (
            <button key={t} type="button" className="token-box" onClick={() => copy(`var(${t})`)}>
              <span className="token-box-shape" style={{ borderRadius: `var(${t})` }} />
              <code>{t}</code>
              <span className="token-value">{px}</span>
              <span className="token-use">{use}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Elevation" note="Bayangan selalu bertint ink, tidak pernah berwarna.">
        <div className="token-boxes">
          {SHADOWS.map(([t, name, use]) => (
            <button key={t} type="button" className="token-box" onClick={() => copy(`var(${t})`)}>
              <span className="token-box-shape token-box-elev" style={{ boxShadow: `var(${t})` }} />
              <strong>{name}</strong>
              <code>{t}</code>
              <span className="token-use">{use}</span>
            </button>
          ))}
        </div>
      </Section>

      <Section title="Fokus & ikon">
        <div className="token-focus-demo">
          <input className="token-focus-input" placeholder="Fokuskan field ini" aria-label="Contoh fokus" />
          <p className="token-note">
            Fokus adalah ring, bukan bayangan: tepi 1px civic blue dengan halo 3px <code>--color-focus-halo</code>. Ikon memakai Lucide line 1.5px, ukuran 16 atau 20px, SVG inline dengan <code>currentColor</code>. Tanpa icon font dan emoji.
          </p>
        </div>
      </Section>

      <Section title="Gerak">
        <ul className="token-rules">
          <li><code>--ease-standard</code> cubic-bezier(0.2, 0, 0, 1) untuk transisi warna dan border (150ms).</li>
          <li><code>--ease-out-expo</code> untuk panel yang masuk. Hormati <code>prefers-reduced-motion</code>.</li>
          <li>Tidak ada gradient, glassmorphism, atau bayangan berwarna.</li>
        </ul>
      </Section>
    </div>
  );
}
