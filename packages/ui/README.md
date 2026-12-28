# @kojidev-io/nirma-ui

React components that share one set of design tokens: 67 components, 6 built-in themes, and built-in text in Indonesian, English, and Japanese. Every prop is typed. Styling is plain CSS, with no CSS-in-JS runtime.

## Install

```bash
pnpm add @kojidev-io/nirma-ui
```

Requires `react` and `react-dom` v18 or v19.

Import the stylesheet once at your app entry, then use the components:

```tsx
import "@kojidev-io/nirma-ui/styles.css";
import { Button } from "@kojidev-io/nirma-ui";

export default function App() {
  return <Button>Save</Button>;
}
```

## Providers

```tsx
import { I18nProvider, ThemeProvider, ToastProvider } from "@kojidev-io/nirma-ui";

<I18nProvider locale="id">
  <ThemeProvider theme="light">
    <ToastProvider>
      <App />
    </ToastProvider>
  </ThemeProvider>
</I18nProvider>;
```

Only `ToastProvider` is required, and only if you call `useToast()`. The package is marked `"use client"`, so the components work from Server Components in the Next.js App Router.

## Fonts

The package does not bundle fonts. The `light` and `dark` themes use **Host Grotesk** and **IBM Plex Mono**; without them, text falls back to Segoe UI or the system font.

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

`graphite` uses **Inter**, `sage` uses Host Grotesk, and `coldchain` uses Inter and JetBrains Mono. `observatory` uses fonts already on the device.

## Themes

| Theme | Look |
| --- | --- |
| `light` (default) | White, navy ink, logo blue and teal. 8px controls, 12px cards |
| `dark` | The dark counterpart of `light` |
| `graphite` | Neutral near-black primary on white. 10px controls, 16px cards |
| `sage` | Calm green with a terracotta accent, pill controls, 20px cards |
| `observatory` | Dark violet ink with an amber primary, roomy |
| `coldchain` | Slate canvas, deep ocean blue, compact with 8px controls and 14px cards, for data-heavy screens |

A theme sets colors, radius, spacing, control height, border width, shadow, and font.

```tsx
import { ThemeProvider, createTheme, generateTheme, themes } from "@kojidev-io/nirma-ui";

<ThemeProvider theme="sage">
  <App />
</ThemeProvider>;

const brand = createTheme(themes.light, { name: "brand", colors: { primary: "#7c3aed" }, radius: { field: 999 } });
const random = generateTheme(); // pass { seed } to get the same theme again
```

The theme is applied to `<html>`, so Modal, Drawer, and Toast, which render into `body`, follow it. Use `scoped` to theme only one part of the page; overlays then keep the root theme.

Without JavaScript, import `@kojidev-io/nirma-ui/themes.css` after `styles.css` and set `<html data-theme="sage">`. `themeToCss(theme)` returns similar CSS for a theme you built.

To design a theme visually, open the Themes page of the documentation site, copy the `createTheme(...)` code, and pass it to `<ThemeProvider theme={myTheme}>`.

### Light and dark pair

```tsx
<ThemeProvider theme={dark ? "observatory" : "coldchain"}>
```

The provider sets `data-theme` to the theme name. If your CSS expects `light` or `dark`, apply the theme with `applyTheme` and set the attribute yourself:

```ts
import { applyTheme, themes } from "@kojidev-io/nirma-ui";

export function setMode(mode: "light" | "dark") {
  applyTheme(mode === "dark" ? themes.observatory : themes.coldchain);
  document.documentElement.dataset.theme = mode;
}
```

## Internationalization

Default component text (aria-labels, placeholders, month and weekday names, "Today", and so on) is available in Indonesian (`id`, the default), English (`en`), and Japanese (`ja`).

```tsx
<I18nProvider locale="ja">
  <App />
</I18nProvider>;
```

Override single strings with the `messages` prop, for example `<I18nProvider locale="en" messages={{ close: "Dismiss" }}>`. Props such as `placeholder` or `emptyMessage` still win over the provider. To read the active strings in your own components, use `useMessages()` and `useLocale()`.

## AI assistants

The package ships `llms.txt` with setup, themes, and every component with its props:

```text
Read node_modules/@kojidev-io/nirma-ui/dist/llms.txt before writing UI code.
```

## Migrating from `@pradnyakuswara/ui`

This package used to be published as `@pradnyakuswara/ui`. npm cannot rename a package, so swap the dependency:

```bash
pnpm remove @pradnyakuswara/ui
pnpm add @kojidev-io/nirma-ui
```

Then replace `@pradnyakuswara/ui` with `@kojidev-io/nirma-ui` in every import, including `styles.css`. Do not install both: styles and providers would be duplicated.

If you cannot change the imports yet, install the new package under the old name:

```json
"@pradnyakuswara/ui": "npm:@kojidev-io/nirma-ui@^1.0.0"
```

Visual changes in 1.0.0: the `light` and `dark` themes use blue `#1b4dd8` for actions (was `#2c5a8c`), and secondary buttons and accents are teal. Your own `--color-*` overrides still apply, but check screens that hard-code the old blue.

## Development

```bash
pnpm install
pnpm --filter @kojidev-io/nirma-ui test
pnpm --filter @kojidev-io/nirma-ui build
```
