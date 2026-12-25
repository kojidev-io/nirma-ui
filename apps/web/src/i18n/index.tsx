import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { I18nProvider } from "@kojidev-io/nirma-ui";
import { DEFAULT_LOCALE, LOCALES, buildDictionary, interpolate, translate, type Locale, type TranslateVars } from "./core";
import { UI_ENTRIES } from "./entries.ui";
import { PROPS_ENTRIES } from "./entries.props";
import { FOUNDATION_ENTRIES } from "./entries.foundation";
import { CARD_TEXT } from "./entries.cards";
import { USAGE } from "./entries.usage";

export { LOCALES, LOCALE_LABEL, DEFAULT_LOCALE } from "./core";
export type { Locale } from "./core";

const DICTIONARY = buildDictionary(UI_ENTRIES, PROPS_ENTRIES, FOUNDATION_ENTRIES, Object.values(CARD_TEXT), Object.values(USAGE).flat());
const STORAGE_KEY = "ui-docs-locale";

/** `t("Antara {min} dan {max}", { min: 1, max: 5 })` — penanda `{nama}` diganti dari `vars`. */
export type TFunction = (source: string, vars?: TranslateVars) => string;

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TFunction;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: (source, vars) => interpolate(translate(DICTIONARY, DEFAULT_LOCALE, source), vars),
});

function readStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && (LOCALES as readonly string[]).includes(stored)) return stored as Locale;
  } catch {
    /* localStorage tidak tersedia */
  }
  return DEFAULT_LOCALE;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readStoredLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* abaikan */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({ locale, setLocale, t: (source, vars) => interpolate(translate(DICTIONARY, locale, source), vars) }),
    [locale, setLocale],
  );

  return (
    <LocaleContext.Provider value={value}>
      <I18nProvider locale={locale}>{children}</I18nProvider>
    </LocaleContext.Provider>
  );
}

/** Fungsi terjemah: `t("teks sumber")` → teks di bahasa aktif (fallback ke teks sumber). */
export function useT(): TFunction {
  return useContext(LocaleContext).t;
}

export function useLocaleState(): Pick<LocaleContextValue, "locale" | "setLocale"> {
  const { locale, setLocale } = useContext(LocaleContext);
  return { locale, setLocale };
}
