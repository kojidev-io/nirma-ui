import type { ThemeColors, ThemeConfig } from "./theme";

type Status = Pick<ThemeColors, "info" | "success" | "warning" | "danger">;

const LIGHT_STATUS: Status = { info: "#24558f", success: "#1d6b41", warning: "#a38219", danger: "#9b2c2c" };
const DARK_STATUS: Status = { info: "#6db3f2", success: "#5fd08a", warning: "#f0c24b", danger: "#f07178" };

type Spec = Omit<ThemeConfig, "name" | "colors"> & {
  colors: Omit<ThemeColors, keyof Status> & Partial<Status>;
};

const define = (name: string, spec: Spec): ThemeConfig => ({
  ...spec,
  name,
  colors: { ...(spec.scheme === "dark" ? DARK_STATUS : LIGHT_STATUS), ...spec.colors },
});

/** Tema bawaan. `light` dan `dark` adalah tampilan asli pustaka ini. */
export const themes = {
  light: define("light", {
    scheme: "light", native: true,
    colors: { primary: "#1b4dd8", secondary: "#0f766e", accent: "#0f766e", base100: "#ffffff", base200: "#f4f5f8", content: "#0e1a2b" },
    radius: { selector: 999, field: 8, box: 12 }, space: 1, size: 1, border: 1, shadow: "soft", font: "grotesk", fontWeight: 600,
  }),
  dark: define("dark", {
    scheme: "dark", native: true,
    colors: { primary: "#1b4dd8", secondary: "#22d3c5", accent: "#0f766e", base100: "#0a111c", base200: "#131f2e", content: "#e6ebf2" },
    radius: { selector: 999, field: 8, box: 12 }, space: 1, size: 1, border: 1, shadow: "soft", font: "grotesk", fontWeight: 600,
  }),
  // Netral hampir hitam di atas putih: sudut lembut, warna hanya untuk yang penting.
  graphite: define("graphite", {
    scheme: "light",
    colors: { primary: "#1f2329", secondary: "#4b5563", accent: "#0f766e", base100: "#ffffff", base200: "#f3f4f6", content: "#111418" },
    radius: { selector: 999, field: 10, box: 16 }, space: 1, size: 1, border: 1, shadow: "soft", font: "inter", fontWeight: 600,
  }),
  // Hijau daun yang kalem dengan aksen terakota: kontrol berbentuk pil, lapang.
  sage: define("sage", {
    scheme: "light",
    colors: { primary: "#2f5d50", secondary: "#3f6f8f", accent: "#a4532f", base100: "#f7f9f6", base200: "#e9eee8", content: "#1c2620" },
    radius: { selector: 999, field: 999, box: 20 }, space: 1.05, size: 1.05, border: 1, shadow: "soft", font: "grotesk", fontWeight: 600,
  }),
  // Ruang pengamatan malam: tinta ungu, lampu amber, lapang, kartu terangkat.
  observatory: define("observatory", {
    scheme: "dark",
    colors: { primary: "#e8a33d", secondary: "#8b9cf7", accent: "#5fd0c0", base100: "#14121f", base200: "#201d30", content: "#ece8f6" },
    radius: { selector: 6, field: 8, box: 14 }, space: 1.15, size: 1.1, border: 1, shadow: "lifted", font: "system", fontWeight: 600,
  }),
  // Kanvas slate, kartu putih, biru laut tua, sinyal sky dan teal; rapat untuk layar padat data.
  // Teks secondary dan tombol danger cukup gelap agar lolos kontras 4.5:1.
  coldchain: define("coldchain", {
    scheme: "light",
    colors: {
      primary: "#0c4a6e", secondary: "#0369a1", accent: "#0c9488", base100: "#f8fafc", base200: "#f1f5f9", content: "#0f172a",
      info: "#075985", success: "#065f46", warning: "#92400e", danger: "#dc2626",
    },
    radius: { selector: 999, field: 8, box: 14 }, space: 0.9, size: 1, border: 1, shadow: "soft", font: "inter", fontWeight: 600,
    vars: {
      "--bg-surface": "#ffffff",
      "--bg-elevated": "#ffffff",
      "--control-bg": "#ffffff",
      "--card-bg": "#ffffff",
      "--text-secondary": "#475569",
      "--text-muted": "#64748b",
      "--border-color": "#d5dee9",
      "--border-subtle": "#e9eef5",
      "--border-strong": "#94a3b8",
      "--card-border": "#e3eaf2",
      "--ui-primary-hover": "#075985",
      "--ui-primary-active": "#082f49",
      "--ui-primary-ring": "rgba(14, 165, 233, 0.35)",
      "--ui-secondary": "#e0f2fe",
      "--ui-secondary-hover": "#bae6fd",
      "--ui-secondary-border": "#bae6fd",
      "--ui-secondary-border-hover": "#38bdf8",
      "--ui-success-subtle": "#ecfdf5",
      "--ui-success-border": "#a7f3d0",
      "--ui-warning-subtle": "#fffbeb",
      "--ui-warning-border": "#fde68a",
      "--ui-danger-subtle": "#fef2f2",
      "--ui-danger-border": "#fecaca",
      "--ui-danger-text": "#991b1b",
      "--ui-info-subtle": "#f0f9ff",
      "--ui-info-border": "#bae6fd",
      "--shadow-button": "0 1px 2px rgba(15, 23, 42, 0.06)",
      "--shadow-1": "0 2px 4px -1px rgba(15, 23, 42, 0.06), 0 1px 2px -1px rgba(15, 23, 42, 0.04)",
      "--shadow-2": "0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -2px rgba(15, 23, 42, 0.03)",
      "--shadow-3": "0 20px 25px -5px rgba(15, 23, 42, 0.15)",
      "--shadow-card-hover": "0 2px 4px -1px rgba(15, 23, 42, 0.06), 0 1px 2px -1px rgba(15, 23, 42, 0.04)",
      "--scrim": "rgba(15, 23, 42, 0.65)",
      "--font-mono": '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    },
  }),
} satisfies Record<string, ThemeConfig>;

export type ThemeName = keyof typeof themes;
export const THEME_NAMES = Object.keys(themes) as ThemeName[];
