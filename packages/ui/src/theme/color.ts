/** Utilitas warna kecil (hex saja) untuk menurunkan dan memeriksa warna tema. */

export type Rgb = [number, number, number];

export const WHITE = "#ffffff";
export const BLACK = "#000000";

export const isHex = (value: unknown): value is string =>
  typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);

export function toRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export const toHex = (rgb: Rgb): string =>
  "#" + rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("");

/** `amount` = porsi `b` (0..1). */
export function mix(a: string, b: string, amount: number): string {
  const from = toRgb(a);
  const to = toRgb(b);
  return toHex(from.map((c, i) => c + (to[i] - c) * amount) as Rgb);
}

export function alpha(hex: string, a: number): string {
  return `rgba(${toRgb(hex).join(", ")}, ${a})`;
}

function luminance(hex: string): number {
  const [r, g, b] = toRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Rasio kontras WCAG (1..21). */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Warna teks di atas `bg`: putih atau gelap, mana yang lebih terbaca (selalu >= 4.5:1). */
export function readableOn(bg: string): string {
  const dark = "#0b0d12";
  const best = contrast(WHITE, bg) >= contrast(dark, bg) ? WHITE : dark;
  return contrast(best, bg) >= 4.5 ? best : BLACK;
}

/** Geser `fg` menuju hitam/putih sampai terbaca di atas semua `backgrounds`. */
export function ensureContrast(fg: string, backgrounds: string[], ratio = 4.5): string {
  const passes = (c: string) => backgrounds.every((bg) => contrast(c, bg) >= ratio);
  const target = contrast(WHITE, backgrounds[0]) >= contrast(BLACK, backgrounds[0]) ? WHITE : BLACK;
  for (let step = 0; step <= 20; step++) {
    const candidate = mix(fg, target, step / 20);
    if (passes(candidate)) return candidate;
  }
  return target;
}

export function hsl(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = s / 100;
  const light = l / 100;
  const f = (n: number) => {
    const k = (n + hue / 30) % 12;
    return (light - sat * Math.min(light, 1 - light) * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255;
  };
  return toHex([f(0), f(8), f(4)]);
}
