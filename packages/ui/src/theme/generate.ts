import { hsl } from "./color";
import type { ThemeConfig, ThemeFont, ThemeShadow } from "./theme";

/** PRNG kecil dan deterministik (mulberry32): seed yang sama menghasilkan tema yang sama. */
function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface GenerateThemeOptions {
  seed?: number;
  scheme?: ThemeConfig["scheme"];
}

/** Membuat tema acak yang harmonis. Kontras teks dijamin oleh `themeToVars`. */
export function generateTheme(options: GenerateThemeOptions = {}): ThemeConfig {
  const seed = options.seed ?? Math.floor(Math.random() * 1_000_000);
  const next = random(seed);
  const range = (min: number, max: number) => min + next() * (max - min);
  const pick = <T,>(list: readonly T[]): T => list[Math.floor(next() * list.length)];

  const roll = next();
  const scheme = options.scheme ?? (roll < 0.55 ? "light" : "dark");
  const dark = scheme === "dark";

  const hue = range(0, 360);
  const [second, third] = pick([[30, 60], [150, 210], [120, 240], [180, 30]] as const);
  const tone = (h: number) => hsl(h, range(55, 85), dark ? range(58, 70) : range(36, 50));
  const tintSat = range(8, 30);

  return {
    name: `random-${seed}`,
    scheme,
    colors: {
      primary: tone(hue),
      secondary: tone(hue + second),
      accent: tone(hue + third),
      base100: hsl(hue, tintSat, dark ? range(7, 12) : range(96, 100)),
      base200: hsl(hue, tintSat, dark ? range(14, 18) : range(91, 95)),
      content: hsl(hue, range(15, 35), dark ? 90 : 14),
      info: hsl(range(200, 225), 70, dark ? 66 : 38),
      success: hsl(range(135, 160), 55, dark ? 60 : 30),
      warning: hsl(range(38, 48), 80, dark ? 62 : 36),
      danger: hsl(range(350, 368), 65, dark ? 68 : 40),
    },
    radius: {
      selector: pick([0, 4, 8, 999]),
      field: pick([0, 4, 8, 12, 999]),
      box: pick([0, 6, 12, 18, 24]),
    },
    space: pick([0.85, 1, 1.1, 1.25]),
    size: pick([0.95, 1, 1.1]),
    border: pick([1, 1, 2, 3]),
    shadow: pick<ThemeShadow>(["none", "soft", "lifted", "hard"]),
    font: pick<ThemeFont>(["grotesk", "system", "rounded", "serif", "mono"]),
    fontWeight: pick([500, 600, 700]),
  };
}
