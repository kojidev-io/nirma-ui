export type Locale = "id" | "en" | "ja";

/** [Indonesia, English, 日本語] */
export type Entry = readonly [id: string, en: string, ja: string];

export const LOCALES: readonly Locale[] = ["id", "en", "ja"];
export const DEFAULT_LOCALE: Locale = "id";

export const LOCALE_LABEL: Record<Locale, { short: string; native: string }> = {
  id: { short: "ID", native: "Bahasa Indonesia" },
  en: { short: "EN", native: "English" },
  ja: { short: "JA", native: "日本語" },
};

const INDEX: Record<Locale, 0 | 1 | 2> = { id: 0, en: 1, ja: 2 };

export function buildDictionary(...groups: Entry[][]): Map<string, Entry> {
  const map = new Map<string, Entry>();
  for (const group of groups) {
    for (const entry of group) {
      // Teks Indonesia dan English sama-sama bisa menjadi kunci (sumber kode bercampur).
      for (const key of [entry[0], entry[1]]) {
        if (!map.has(key)) map.set(key, entry);
      }
    }
  }
  return map;
}

export type TranslateVars = Record<string, string | number>;

/** Mengganti penanda `{nama}` pada teks dengan nilai dari `vars`. */
export function interpolate(text: string, vars?: TranslateVars): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}

export function translate(dict: Map<string, Entry>, locale: Locale, source: string): string {
  const entry = dict.get(source);
  if (entry) return entry[INDEX[locale]];
  // Breadcrumb "Components / Forms & Inputs / Input" (atau berakhir " /"): terjemahkan per segmen.
  if (source.includes("/")) {
    return source.replace(/[^/]+/g, (segment) => {
      const text = segment.trim();
      const hit = text ? dict.get(text) : undefined;
      return hit ? segment.replace(text, hit[INDEX[locale]]) : segment;
    });
  }
  return source;
}
