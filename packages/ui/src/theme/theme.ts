import { BLACK, WHITE, alpha, ensureContrast, isHex, mix, readableOn } from "./color";

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  /** Latar halaman. */
  base100: string;
  /** Latar field nonaktif, hover, sidebar. */
  base200: string;
  /** Warna teks utama di atas base. */
  content: string;
  info: string;
  success: string;
  warning: string;
  danger: string;
}

export type ThemeShadow = "none" | "soft" | "lifted" | "hard";
export type ThemeFont = "inter" | "grotesk" | "system" | "rounded" | "serif" | "mono";

export interface ThemeConfig {
  name: string;
  scheme: "light" | "dark";
  colors: ThemeColors;
  /** Radius dalam px. `selector`: checkbox/badge/switch, `field`: tombol/input, `box`: card/modal. */
  radius: { selector: number; field: number; box: number };
  /** Pengali padding, margin, dan gap (1 = default). */
  space: number;
  /** Pengali tinggi kontrol (1 = default). */
  size: number;
  /** Tebal border dalam px. */
  border: number;
  shadow: ThemeShadow;
  font: ThemeFont;
  fontWeight: number;
  /** Pakai token CSS bawaan (tema `light` dan `dark`) saat dipasang di root. */
  native?: boolean;
  /**
   * Nilai CSS variable persis, menimpa hasil turunan. Hanya untuk tema yang ditulis di kode;
   * `createTheme` membuangnya supaya perubahan warna tidak tertutup.
   */
  vars?: Record<string, string>;
}

export type ThemeOverrides = Partial<Omit<ThemeConfig, "colors" | "radius">> & {
  colors?: Partial<ThemeColors>;
  radius?: Partial<ThemeConfig["radius"]>;
};

export const THEME_FONTS: Record<ThemeFont, string> = {
  inter: '"Inter", "Segoe UI", system-ui, sans-serif',
  grotesk: '"Host Grotesk", "Segoe UI", system-ui, sans-serif',
  system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  rounded: 'ui-rounded, "SF Pro Rounded", "Nunito", "Varela Round", system-ui, sans-serif',
  serif: 'Georgia, "Iowan Old Style", "Times New Roman", serif',
  mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
};

export const THEME_SHADOWS: readonly ThemeShadow[] = ["none", "soft", "lifted", "hard"];

/** Batas nilai numerik; dipakai `createTheme` dan theme builder. */
export const THEME_LIMITS = {
  selector: [0, 999],
  field: [0, 999],
  box: [0, 32],
  space: [0.7, 1.4],
  size: [0.85, 1.25],
  border: [0, 3],
  fontWeight: [400, 800],
} as const;

const clamp = (value: unknown, [min, max]: readonly [number, number], fallback: number) =>
  typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;

/**
 * Membuat tema dari tema dasar + perubahan. Nilai yang tidak valid (mis. dari JSON tersimpan)
 * diabaikan atau dijepit, sehingga hasilnya selalu aman ditulis ke CSS.
 */
export function createTheme(base: ThemeConfig, overrides: ThemeOverrides = {}): ThemeConfig {
  const colors = { ...base.colors };
  for (const key of Object.keys(colors) as (keyof ThemeColors)[]) {
    const value = overrides.colors?.[key];
    if (isHex(value)) colors[key] = value.toLowerCase();
  }
  const radius = overrides.radius ?? {};
  return {
    name: (overrides.name ?? base.name).replace(/[^a-z0-9_-]/gi, "-") || base.name,
    scheme: overrides.scheme === "light" || overrides.scheme === "dark" ? overrides.scheme : base.scheme,
    colors,
    radius: {
      selector: clamp(radius.selector, THEME_LIMITS.selector, base.radius.selector),
      field: clamp(radius.field, THEME_LIMITS.field, base.radius.field),
      box: clamp(radius.box, THEME_LIMITS.box, base.radius.box),
    },
    space: clamp(overrides.space, THEME_LIMITS.space, base.space),
    size: clamp(overrides.size, THEME_LIMITS.size, base.size),
    border: clamp(overrides.border, THEME_LIMITS.border, base.border),
    shadow: THEME_SHADOWS.includes(overrides.shadow as ThemeShadow) ? (overrides.shadow as ThemeShadow) : base.shadow,
    font: overrides.font && Object.prototype.hasOwnProperty.call(THEME_FONTS, overrides.font) ? overrides.font : base.font,
    fontWeight: clamp(overrides.fontWeight, THEME_LIMITS.fontWeight, base.fontWeight),
  };
}

function shadows(theme: ThemeConfig): Record<string, string> {
  const dark = theme.scheme === "dark";
  const ink = dark ? BLACK : theme.colors.content;
  const k = dark ? 4 : 1;
  const a = (v: number) => alpha(ink, Math.min(0.6, v * k));
  const sets: Record<ThemeShadow, [string, string, string, string, string]> = {
    // [button, 1, 2, 3, card]
    none: ["0 0 transparent", "0 0 transparent", "0 0 transparent", `0 8px 24px ${a(0.12)}`, "0 0 transparent"],
    soft: [
      `0 1px 2px ${a(0.08)}`,
      `0 1px 2px ${a(0.06)}`,
      `0 2px 4px ${a(0.06)}, 0 8px 16px ${a(0.06)}`,
      `0 12px 32px ${a(0.12)}`,
      "0 0 transparent",
    ],
    lifted: [
      `0 2px 6px ${a(0.16)}`,
      `0 2px 6px ${a(0.1)}`,
      `0 6px 12px ${a(0.08)}, 0 16px 32px ${a(0.1)}`,
      `0 24px 56px ${a(0.2)}`,
      `0 4px 8px ${a(0.05)}, 0 12px 28px ${a(0.09)}`,
    ],
    hard: ["", "", "", "", ""],
  };
  if (theme.shadow === "hard") {
    const line = theme.colors.content;
    sets.hard = [`2px 2px 0 ${line}`, `2px 2px 0 ${line}`, `4px 4px 0 ${line}`, `8px 8px 0 ${line}`, `4px 4px 0 ${line}`];
  }
  const [button, one, two, three, card] = sets[theme.shadow];
  return {
    "--shadow-button": button,
    "--shadow-1": one,
    "--shadow-2": two,
    "--shadow-3": three,
    "--shadow-card": card,
    "--shadow-card-hover": two,
  };
}

/** Menerjemahkan konfigurasi tema menjadi seluruh CSS custom property yang dipakai komponen. */
export function themeToVars(theme: ThemeConfig): Record<string, string> {
  const { colors: c, radius, scheme } = theme;
  const dark = scheme === "dark";
  const bg = c.base100;
  const surface = dark ? mix(bg, WHITE, 0.05) : bg;
  const elevated = dark ? mix(bg, WHITE, 0.09) : bg;
  const grounds = [bg, c.base200, surface, elevated];

  const text = ensureContrast(c.content, grounds, 7);
  const secondary = ensureContrast(mix(text, bg, 0.25), grounds);
  const muted = ensureContrast(mix(text, bg, 0.35), grounds);
  const line = (amount: number) => alpha(text, amount);

  // Hover menjauhi warna teks tombol, jadi kontrasnya tidak pernah turun.
  const solid = (color: string) => {
    const fg = readableOn(color);
    const away = fg === WHITE ? BLACK : WHITE;
    return { fg, hover: mix(color, away, 0.12), active: mix(color, away, 0.24) };
  };
  const tint = (color: string) => mix(bg, color, dark ? 0.22 : 0.12);
  const onTint = (color: string) => ensureContrast(color, [...grounds, tint(color)]);

  const primary = solid(c.primary);
  const danger = solid(c.danger);
  const primaryText = onTint(c.primary);

  const vars: Record<string, string> = {
    "--bg-base": bg,
    "--bg-sidebar": bg,
    "--bg-surface": surface,
    "--bg-elevated": elevated,
    "--bg-subtle": c.base200,
    "--bg-canvas": bg,
    "--canvas-dots": line(0.08),

    "--text-primary": text,
    "--text-secondary": secondary,
    "--text-muted": muted,

    "--border-color": line(0.16),
    "--border-subtle": line(0.09),
    "--border-strong": line(0.28),

    "--toolbar-bg": bg,
    "--control-bg": surface,
    "--control-hover": line(0.07),
    "--control-text": text,
    "--card-bg": surface,
    "--card-border": theme.shadow === "hard" ? text : line(0.14),
    "--card-footer-bg": c.base200,
    "--code-bg": dark ? mix(bg, BLACK, 0.3) : text,
    "--code-text": dark ? text : bg,
    "--primary-accent": primaryText,

    "--semantic-action-primary": c.primary,
    "--ui-primary": c.primary,
    "--ui-primary-hover": primary.hover,
    "--ui-primary-active": primary.active,
    "--ui-primary-fg": primary.fg,
    "--ui-primary-subtle": tint(c.primary),
    "--ui-primary-border": alpha(c.primary, 0.4),
    "--ui-primary-border-hover": alpha(c.primary, 0.65),
    "--ui-primary-ring": alpha(c.primary, 0.25),
    "--ui-primary-shadow": "transparent",
    "--ui-primary-shadow-hover": "transparent",
    "--ui-primary-text": primaryText,

    "--ui-secondary": tint(c.secondary),
    "--ui-secondary-hover": mix(bg, c.secondary, dark ? 0.32 : 0.2),
    "--ui-secondary-border": "transparent",
    "--ui-secondary-border-hover": "transparent",
    "--ui-secondary-fg": onTint(c.secondary),

    "--ui-success": onTint(c.success),
    "--ui-success-subtle": tint(c.success),
    "--ui-success-border": alpha(c.success, 0.45),
    "--ui-warning": onTint(c.warning),
    "--ui-warning-subtle": tint(c.warning),
    "--ui-warning-border": alpha(c.warning, 0.5),
    "--ui-warning-text": onTint(c.warning),
    "--ui-danger": c.danger,
    "--ui-danger-fg": danger.fg,
    "--ui-danger-hover": danger.hover,
    "--ui-danger-text": onTint(c.danger),
    "--ui-danger-subtle": tint(c.danger),
    "--ui-danger-border": alpha(c.danger, 0.45),
    "--ui-danger-ring": alpha(c.danger, 0.2),
    "--ui-info": onTint(c.info),
    "--ui-info-subtle": tint(c.info),
    "--ui-info-border": alpha(c.info, 0.45),

    "--ui-confirm-bg": tint(c.accent),
    "--ui-confirm-fg": onTint(c.accent),
    "--brand-secondary": onTint(c.accent),
    "--scrim": alpha(BLACK, dark ? 0.6 : 0.35),

    ...shadows(theme),

    "--radius-selector": `${radius.selector}px`,
    "--radius-field": `${radius.field}px`,
    "--radius-xs": `${Math.min(radius.field / 2, 8)}px`,
    "--radius-sm": `${Math.min(radius.field, 12)}px`,
    "--radius-md": `${Math.min(radius.field, radius.box, 12)}px`,
    "--radius-lg": `${radius.box}px`,
    "--radius-xl": `${radius.box}px`,

    "--ui-space": String(theme.space),
    "--ui-size": String(theme.size),
    "--ui-border": `${theme.border}px`,

    "--font-sans": THEME_FONTS[theme.font],
    "--font-display": THEME_FONTS[theme.font],
    "--weight-bold": String(theme.fontWeight),
  };

  // --space-* di :root tidak ikut dihitung ulang di subtree, jadi ditulis sebagai nilai akhir.
  for (const [step, px] of [[1, 4], [2, 8], [3, 12], [4, 16], [5, 20], [6, 24], [8, 32], [10, 40], [12, 48], [16, 64], [20, 80], [24, 96]]) {
    vars[`--space-${step}`] = `${Math.round(px * theme.space * 100) / 100}px`;
  }
  return { ...vars, ...theme.vars };
}

/** CSS siap tempel untuk `<html data-theme="nama">` atau elemen mana pun dengan atribut yang sama. */
export function themeToCss(theme: ThemeConfig): string {
  const safe = { ...createTheme(theme), vars: theme.vars };
  const { name } = safe;
  const selector = `:root[data-theme="${name}"],\n[data-theme="${name}"]`;
  const lines = Object.entries(themeToVars(safe)).map(([key, value]) => `  ${key}: ${value};`);
  return [
    `${selector} {`,
    `  color-scheme: ${theme.scheme};`,
    ...lines,
    "  background-color: var(--bg-base);",
    "  color: var(--text-primary);",
    "  font-family: var(--font-sans);",
    "}",
    "",
  ].join("\n");
}

const applied = new WeakMap<HTMLElement, string[]>();

/**
 * Memasang tema pada sebuah elemen (default `<html>`). Tema `native` yang dipasang di `<html>`
 * hanya mengatur `data-theme`, sehingga token bawaan `styles.css` yang berlaku.
 */
export function applyTheme(theme: ThemeConfig, element: HTMLElement = document.documentElement): void {
  const vars = themeToVars(theme);
  // Buang variabel tema sebelumnya yang tidak dimiliki tema baru (mis. dari `vars`).
  for (const key of applied.get(element) ?? []) element.style.removeProperty(key);
  applied.set(element, Object.keys(vars));
  const useStylesheet = theme.native && element === element.ownerDocument.documentElement;
  for (const [key, value] of Object.entries(vars)) {
    if (useStylesheet) element.style.removeProperty(key);
    else element.style.setProperty(key, value);
  }
  element.style.colorScheme = theme.scheme;
  element.setAttribute("data-theme", theme.name);
}
