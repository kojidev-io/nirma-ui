import { render, screen } from "@testing-library/react";
import { contrast } from "./color";
import { generateTheme } from "./generate";
import { THEME_NAMES, themes } from "./presets";
import { applyTheme, createTheme, themeToCss, themeToVars, type ThemeConfig } from "./theme";
import { ThemeProvider } from "./ThemeProvider";

function expectReadable(theme: ThemeConfig) {
  const v = themeToVars(theme);
  const pairs: [string, string][] = [
    ["--text-primary", "--bg-base"],
    ["--text-secondary", "--bg-subtle"],
    ["--text-muted", "--bg-elevated"],
    ["--ui-primary-fg", "--ui-primary"],
    ["--ui-primary-fg", "--ui-primary-hover"],
    ["--ui-danger-fg", "--ui-danger"],
    ["--ui-primary-text", "--ui-primary-subtle"],
    ["--ui-secondary-fg", "--ui-secondary"],
    ["--ui-success", "--ui-success-subtle"],
    ["--ui-warning", "--ui-warning-subtle"],
    ["--ui-danger-text", "--ui-danger-subtle"],
    ["--ui-info", "--ui-info-subtle"],
  ];
  for (const [fg, bg] of pairs) {
    expect(contrast(v[fg], v[bg]), `${theme.name}: ${fg} di atas ${bg}`).toBeGreaterThanOrEqual(4.5);
  }
}

afterEach(() => {
  document.documentElement.removeAttribute("style");
  document.documentElement.removeAttribute("data-theme");
});

describe("theme", () => {
  it.each(THEME_NAMES)("preset %s terbaca (WCAG AA)", (name) => expectReadable(themes[name]));

  it("tema acak selalu terbaca", () => {
    for (let seed = 0; seed < 500; seed++) expectReadable(generateTheme({ seed }));
  });

  it("seed yang sama menghasilkan tema yang sama", () => {
    expect(generateTheme({ seed: 42 })).toEqual(generateTheme({ seed: 42 }));
    expect(generateTheme({ seed: 42, scheme: "dark" }).scheme).toBe("dark");
  });

  it("createTheme membuang nilai tidak valid dan menjepit angka", () => {
    const theme = createTheme(themes.light, {
      name: 'x"] { } body',
      colors: { primary: "red; } body {" , accent: "#AABBCC" },
      space: 99,
      border: Number.NaN,
      font: "toString" as never,
    });
    expect(theme.name).toMatch(/^[a-z0-9_-]+$/i);
    expect(theme.colors.primary).toBe(themes.light.colors.primary);
    expect(theme.colors.accent).toBe("#aabbcc");
    expect(theme.space).toBe(1.4);
    expect(theme.border).toBe(1);
    expect(theme.font).toBe("grotesk");
    expect(theme.native).toBeUndefined();
  });

  it("themeToCss menulis selector data-theme", () => {
    const css = themeToCss(themes.batik);
    expect(css).toContain('[data-theme="batik"]');
    expect(css).toContain("--ui-border: 1px;");
  });

  it("applyTheme menulis variabel, dan tema native membersihkannya", () => {
    const root = document.documentElement;
    applyTheme(themes.blueprint);
    expect(root.getAttribute("data-theme")).toBe("blueprint");
    expect(root.style.getPropertyValue("--ui-border")).toBe("1px");
    applyTheme(themes.dark);
    expect(root.getAttribute("data-theme")).toBe("dark");
    expect(root.style.getPropertyValue("--ui-border")).toBe("");
  });

  it("vars menimpa turunan dan tidak tertinggal saat ganti tema", () => {
    const root = document.documentElement;
    applyTheme(themes.coldchain);
    expect(root.style.getPropertyValue("--ui-primary-hover")).toBe("#1e293b");
    expect(themeToCss(themes.coldchain)).toContain("--ui-secondary: #e0f2fe;");
    applyTheme(themes.batik);
    expect(root.style.getPropertyValue("--font-mono")).toBe("");
    expect(createTheme(themes.coldchain).vars).toBeUndefined();
  });

  it("ThemeProvider memasang di root dan memulihkan saat unmount", () => {
    const { unmount } = render(<ThemeProvider theme="batik">isi</ThemeProvider>);
    expect(document.documentElement.getAttribute("data-theme")).toBe("batik");
    unmount();
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
  });

  it("ThemeProvider scoped tidak menyentuh root", () => {
    render(
      <ThemeProvider theme="blueprint" scoped>
        <span>isi</span>
      </ThemeProvider>,
    );
    const wrapper = screen.getByText("isi").parentElement!;
    expect(wrapper.getAttribute("data-theme")).toBe("blueprint");
    expect(wrapper.style.getPropertyValue("--radius-field")).toBe("0px");
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
  });
});
