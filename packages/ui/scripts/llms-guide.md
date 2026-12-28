# @kojidev-io/nirma-ui

React 18/19 component library with design tokens and themes. This file is for people and AI assistants.
Use only the components and props listed here; if something is not listed, check the TypeScript types.

## Setup

```bash
pnpm add @kojidev-io/nirma-ui
```

```tsx
// main.tsx
import "@kojidev-io/nirma-ui/styles.css"; // required, once, before your own CSS
import { I18nProvider, ThemeProvider, ToastProvider } from "@kojidev-io/nirma-ui";

createRoot(document.getElementById("root")!).render(
  <I18nProvider locale="id">
    <ThemeProvider theme="light">
      <ToastProvider>
        <App />
      </ToastProvider>
    </ThemeProvider>
  </I18nProvider>,
);
```

- `ToastProvider` is required for `useToast()`.
- `I18nProvider` is optional; default text is Indonesian. Locales: `id`, `en`, `ja`.
- No Tailwind or CSS-in-JS setup is needed.
- Fonts are not bundled. Load them yourself (Google Fonts or `@fontsource/*`):
  `light`/`dark`: Host Grotesk, IBM Plex Mono. `graphite`: Inter. `sage`: Host Grotesk. `coldchain`: Inter, JetBrains Mono.
- Next.js App Router: the package is marked `"use client"`, so components can be rendered from Server Components.
  Call functions such as `createTheme` or `useToast` from client components only.

## Themes

Built in: `light` (default), `dark`, `graphite`, `sage`, `observatory` (dark), `coldchain`.

```tsx
<ThemeProvider theme="coldchain">...</ThemeProvider>
```

`themes.css` is only for setting a theme without JavaScript:
`import "@kojidev-io/nirma-ui/themes.css"` after `styles.css`, then `<html data-theme="sage">`.

### Light and dark with your own pair of themes

```tsx
const [dark, setDark] = useState(false);

<ThemeProvider theme={dark ? "observatory" : "coldchain"}>
  <Switch label="Dark" checked={dark} onChange={setDark} />
</ThemeProvider>;
```

`ThemeProvider` sets `data-theme` on `<html>` to the theme name (`coldchain`, not `light`). If your CSS or code
expects `data-theme="light|dark"`, do not use the provider; apply the theme yourself and set the attribute after it:

```ts
import { applyTheme, themes } from "@kojidev-io/nirma-ui";

export function setMode(mode: "light" | "dark") {
  applyTheme(mode === "dark" ? themes.observatory : themes.coldchain);
  document.documentElement.dataset.theme = mode;
}
```

### Theme generator

1. Open the Themes page of the documentation site, then randomize or edit a theme.
2. Copy the generated `createTheme(...)` code into your project, for example `theme.ts`.
3. Pass it to the provider: `<ThemeProvider theme={myTheme}>`.

Or in code:

```ts
import { createTheme, generateTheme, themes } from "@kojidev-io/nirma-ui";

export const brand = createTheme(themes.light, {
  name: "brand",
  colors: { primary: "#7c3aed" },
  radius: { field: 999 },
});
export const random = generateTheme({ seed: 42 }); // same seed, same theme
```

## Common patterns

```tsx
const { toast } = useToast();
toast({ title: "Saved", variant: "success" });
```

```tsx
<Modal open={open} onClose={() => setOpen(false)} title="Edit">
  <Input label="Name" />
</Modal>
```

## Styling

Prefer component props, then `className`, then CSS variables such as `--ui-primary`, `--bg-surface`,
`--text-primary`, `--border-color`, `--radius-sm`. Do not target internal class names; they may change.
