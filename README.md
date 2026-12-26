<p align="center">
  <img src="./assets/banner.png" alt="NirmaUI" width="100%" />
</p>

# NirmaUI

React components that share one set of design tokens: 63 components, 6 built-in themes, and built-in text in Indonesian, English, and Japanese. Styling is plain CSS (CSS Modules and CSS variables), with no CSS-in-JS runtime.

[![npm](https://img.shields.io/npm/v/@kojidev-io/nirma-ui?color=1b4dd8)](https://www.npmjs.com/package/@kojidev-io/nirma-ui)

## Install

```bash
pnpm add @kojidev-io/nirma-ui
```

```tsx
import "@kojidev-io/nirma-ui/styles.css";
import { Button, ThemeProvider } from "@kojidev-io/nirma-ui";

export default function App() {
  return (
    <ThemeProvider theme="light">
      <Button>Save</Button>
    </ThemeProvider>
  );
}
```

Requires `react` and `react-dom` v18 or v19. Fonts, themes, and i18n are covered in [packages/ui/README.md](./packages/ui/README.md).

## Themes

<p align="center">
  <img src="./assets/themes.png" alt="The six themes: light, dark, blueprint, batik, observatory, coldchain" width="100%" />
</p>

## Repository

| Path          | Contents                                              |
| ------------- | ----------------------------------------------------- |
| `packages/ui` | The published library (`@kojidev-io/nirma-ui`)        |
| `apps/web`    | Documentation site and playground (Vite + React)      |
| `assets`      | Images used in the READMEs                            |

The workspace uses [pnpm](https://pnpm.io) and [Turborepo](https://turborepo.com). Releases go through [Changesets](https://github.com/changesets/changesets).

## Development

Needs Node.js LTS and pnpm 12.

```bash
pnpm install
pnpm dev     # docs site and library in watch mode
pnpm build
pnpm lint
pnpm --filter @kojidev-io/nirma-ui test
```

## License

ISC
