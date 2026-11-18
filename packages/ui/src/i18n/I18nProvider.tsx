import { createContext, useContext, useMemo, type ReactNode } from "react";
import { DEFAULT_LOCALE, MESSAGES, type Locale, type Messages } from "./messages";

export interface I18nContextValue {
  locale: Locale;
  messages: Messages;
}

const DEFAULT_VALUE: I18nContextValue = { locale: DEFAULT_LOCALE, messages: MESSAGES[DEFAULT_LOCALE] };

const I18nContext = createContext<I18nContextValue>(DEFAULT_VALUE);

export interface I18nProviderProps {
  /** Bahasa aktif: "id" (default), "en", atau "ja". */
  locale: Locale;
  /** Override sebagian teks bawaan untuk bahasa aktif. */
  messages?: Partial<Messages>;
  children?: ReactNode;
}

export function I18nProvider({ locale, messages, children }: I18nProviderProps) {
  const value = useMemo<I18nContextValue>(
    () => ({ locale, messages: { ...(MESSAGES[locale] ?? MESSAGES[DEFAULT_LOCALE]), ...messages } }),
    [locale, messages],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** Mengambil teks bawaan komponen sesuai bahasa dari `I18nProvider` (default: Indonesia). */
export function useMessages(): Messages {
  return useContext(I18nContext).messages;
}

export function useLocale(): Locale {
  return useContext(I18nContext).locale;
}
