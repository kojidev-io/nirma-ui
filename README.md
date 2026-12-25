<p align="center">
  <img src="./assets/banner.png" alt="NirmaUI: React components, design tokens, and themes" width="100%" />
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

## 👀 Preview

<p align="center">
  <img src="./assets/preview-home.png" alt="NirmaUI documentation home page" width="100%" />
</p>
<p align="center">
  <img src="./assets/preview-components.png" alt="Component overview in the documentation" width="100%" />
</p>

## 🎨 Themes

<p align="center">
  <img src="./assets/themes.png" alt="The six themes: light, dark, blueprint, batik, observatory, coldchain" width="100%" />
</p>

## 🚀 Quick start

```bash
pnpm add @kojidev-io/nirma-ui
```

```tsx
import "@kojidev-io/nirma-ui/styles.css";
import { Button, ThemeProvider } from "@kojidev-io/nirma-ui";

export default function App() {
  return (
    <ThemeProvider theme="light">
      <Button>Click me</Button>
    </ThemeProvider>
  );
}
```

See [`packages/ui/README.md`](./packages/ui/README.md) for fonts, theming, i18n, and migration from `@pradnyakuswara/ui`.
Peer dependencies: `react` and `react-dom` (v18 or v19).

## 🗂️ Repository structure

| Path          | Description                                                        |
| ------------- | ------------------------------------------------------------------ |
| `packages/ui` | The published component library (`@kojidev-io/nirma-ui`)          |
| `apps/web`    | Documentation and playground app (Vite + React)                    |
| `assets`      | Images used by the README files                                    |
| `.changeset`  | Pending release notes managed by [Changesets](https://github.com/changesets/changesets) |

The workspace is managed with [pnpm](https://pnpm.io) and orchestrated by [Turborepo](https://turborepo.com).

## 🛠️ Development

Requirements: Node.js (LTS) and pnpm 12.

```bash
pnpm install
pnpm dev      # start the docs app and the library in watch mode
pnpm build    # build every package
pnpm lint
```

```bash
pnpm --filter @kojidev-io/nirma-ui test
pnpm --filter @kojidev-io/nirma-ui exec tsc --noEmit
```

## 📄 License

ISC
