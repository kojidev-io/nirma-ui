import React, { createContext, useContext, useEffect, useMemo } from "react";
import { themes, type ThemeName } from "./presets";
import { applyTheme, themeToVars, type ThemeConfig } from "./theme";

const ThemeContext = createContext<ThemeConfig>(themes.light);

/** Tema aktif dari `ThemeProvider` terdekat. */
export function useTheme(): ThemeConfig {
  return useContext(ThemeContext);
}

export interface ThemeProviderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Nama tema bawaan atau konfigurasi sendiri. */
  theme?: ThemeName | ThemeConfig;
  /**
   * `false` (default): tema dipasang di `<html>`, sehingga Modal, Drawer, dan Toast ikut bertema.
   * `true`: hanya berlaku untuk isi provider ini (tidak untuk elemen yang di-portal ke `body`).
   */
  scoped?: boolean;
  children?: React.ReactNode;
}

export function ThemeProvider({ theme = "light", scoped = false, style, children, ...props }: ThemeProviderProps) {
  const config = typeof theme === "string" ? themes[theme] : theme;
  const vars = useMemo(() => (scoped ? themeToVars(config) : null), [scoped, config]);

  useEffect(() => {
    if (scoped) return;
    const root = document.documentElement;
    const previousStyle = root.getAttribute("style");
    const previousTheme = root.getAttribute("data-theme");
    applyTheme(config, root);
    return () => {
      if (previousStyle === null) root.removeAttribute("style");
      else root.setAttribute("style", previousStyle);
      if (previousTheme === null) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", previousTheme);
    };
  }, [scoped, config]);

  return (
    <ThemeContext.Provider value={config}>
      {vars ? (
        <div
          {...props}
          data-theme={config.name}
          style={{
            ...(vars as React.CSSProperties),
            colorScheme: config.scheme,
            backgroundColor: "var(--bg-base)",
            color: "var(--text-primary)",
            fontFamily: "var(--font-sans)",
            ...style,
          }}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </ThemeContext.Provider>
  );
}
