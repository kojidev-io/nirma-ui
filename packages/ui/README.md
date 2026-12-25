<p align="center">
  <img src="https://raw.githubusercontent.com/kojidev-io/nirma-ui/main/assets/banner.png" alt="NirmaUI: React components, design tokens, and themes" width="100%" />
</p>

<div align="center">

[![npm](https://img.shields.io/npm/v/@kojidev-io/nirma-ui?style=for-the-badge&logo=npm&color=1b4dd8)](https://www.npmjs.com/package/@kojidev-io/nirma-ui)
![React 18 | 19](https://img.shields.io/badge/React-18%20%7C%2019-0f766e?style=for-the-badge&logo=react&logoColor=white)
![TypeScript ready](https://img.shields.io/badge/TypeScript-ready-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![components 63](https://img.shields.io/badge/components-63-8b5cf6?style=for-the-badge)
![themes 6](https://img.shields.io/badge/themes-6-ff6b4a?style=for-the-badge)

**One system, every screen.** 63 React components that share one set of design tokens.

</div>

## ✨ Highlights

| | |
| --- | --- |
| 🧩 **63 components** | Forms, data, feedback, navigation, and overlays |
| 🎨 **6 built-in themes** | Or generate your own with contrast checked for you |
| 🌗 **Light and dark** | Follow the logo's blue to teal |
| 🌍 **3 languages** | Built-in component text in Indonesian, English, and Japanese |
| 🔤 **Typed** | TypeScript definitions for every prop |
| 🪶 **Plain CSS** | CSS Modules and CSS variables, no CSS-in-JS runtime |

<p align="center">
  <img src="https://raw.githubusercontent.com/kojidev-io/nirma-ui/main/assets/preview-home.png" alt="NirmaUI documentation" width="100%" />
</p>

## 🚀 Installation

```bash
pnpm add @kojidev-io/nirma-ui
```

Peer dependencies: `react` and `react-dom` (v18 or v19).

## 🧱 Usage

Import the styles once, at your app entry point:

```tsx
import "@kojidev-io/nirma-ui/styles.css";
```

Then use the components:

```tsx
import { Button } from "@kojidev-io/nirma-ui";

export default function App() {
  return <Button>Click me</Button>;
}
```

## 🧩 Providers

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

`ToastProvider` is required for `useToast()`; the other two are optional. With Next.js App Router the components work
from Server Components because the package is marked `"use client"`.

## 🤖 Using an AI assistant

The package ships `llms.txt`: setup, themes, and every component with its props. Point your assistant at it:

```text
Read node_modules/@kojidev-io/nirma-ui/dist/llms.txt before writing UI code.
```

## 🔤 Fonts

The package does not bundle any fonts. The default `light` and `dark` themes expect **Host Grotesk** and **IBM Plex Mono**;
without them, text falls back to Segoe UI or the system font. Load them in your HTML, for example from Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

Other themes: `blueprint` uses IBM Plex Mono, and `coldchain` uses **Inter** and JetBrains Mono. `batik` and
`observatory` use fonts already on the device.

## 🚚 Migrating from `@pradnyakuswara/ui`

This package was previously published as `@pradnyakuswara/ui`. npm cannot rename a package, so switch the dependency:

```bash
pnpm remove @pradnyakuswara/ui
pnpm add @kojidev-io/nirma-ui
```

Then replace `@pradnyakuswara/ui` with `@kojidev-io/nirma-ui` in your imports, including `styles.css`.

If you cannot change the imports yet, install the new package under the old name:

```json
"@pradnyakuswara/ui": "npm:@kojidev-io/nirma-ui@^1.0.0"
```

Do not install both packages in one app: styles and providers would be duplicated.

What changes visually in 1.0.0: the `light` and `dark` themes now use blue `#1b4dd8` for actions (was `#2c5a8c`),
and secondary buttons and accents are teal. If your app overrides `--color-*` tokens, your values still apply;
check screens that hard-code the old blue.

## 🎨 Themes

<p align="center">
  <img src="https://raw.githubusercontent.com/kojidev-io/nirma-ui/main/assets/themes.png" alt="The six themes" width="100%" />
</p>

Built-in themes: `light` (default), `dark`, `blueprint` (sharp, monospace, compact), `batik` (indigo and brown on
cream, serif), `observatory` (dark violet with amber, roomy), `coldchain` (navy and sky on slate, compact). A theme sets colors, radius, padding/margin, control height,
border width, shadow, and font.

```tsx
import { ThemeProvider, createTheme, generateTheme, themes } from "@kojidev-io/nirma-ui";

<ThemeProvider theme="batik">
  <App />
</ThemeProvider>;

const brand = createTheme(themes.light, { name: "brand", colors: { primary: "#7c3aed" }, radius: { field: 999 } });
const surprise = generateTheme(); // pass { seed } to get the same theme again
```

By default the theme is applied to `<html>`, so portalled overlays (Modal, Drawer, Toast) follow it. Use `scoped` to
theme only a subtree; overlays rendered into `body` then keep the root theme.

Without JavaScript, import `@kojidev-io/nirma-ui/themes.css` after `styles.css` and set `<html data-theme="batik">`.
`themeToCss(theme)` returns the same kind of CSS for your own theme.

### Light and dark with your own pair

```tsx
<ThemeProvider theme={dark ? "observatory" : "coldchain"}>
```

The provider sets `data-theme` to the theme name. If your CSS or code expects `data-theme="light|dark"`, apply the theme
yourself and set the attribute afterwards:

```ts
import { applyTheme, themes } from "@kojidev-io/nirma-ui";

export function setMode(mode: "light" | "dark") {
  applyTheme(mode === "dark" ? themes.observatory : themes.coldchain);
  document.documentElement.dataset.theme = mode;
}
```

### Theme generator

Open the Themes page of the documentation site, randomize or edit a theme, copy the `createTheme(...)` code into your
project, and pass it to `<ThemeProvider theme={myTheme}>`.

## 🌍 Internationalization (i18n)

Default component text (aria-labels, placeholders, month and weekday names, "Today", etc.) is available in
Indonesian (`id`, the default), English (`en`), and Japanese (`ja`). Wrap your app in `I18nProvider`:

```tsx
import { I18nProvider } from "@kojidev-io/nirma-ui";

<I18nProvider locale="ja">
  <App />
</I18nProvider>;
```

Override individual strings with the `messages` prop, e.g. `<I18nProvider locale="en" messages={{ close: "Dismiss" }}>`.
Props such as `placeholder` or `emptyMessage` still take precedence over the provider. Use `useMessages()` / `useLocale()`
to read the active strings in your own components.

## 🛠️ Development

```bash
pnpm install
pnpm --filter @kojidev-io/nirma-ui test
pnpm --filter @kojidev-io/nirma-ui build
```
