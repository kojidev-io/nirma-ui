# @pradnyakuswara/ui

React UI component library built on a design-token based design system.

## Installation

This package is published to [GitHub Packages](https://github.com/PradnyaKuswara/ui/pkgs/npm/ui). Point the `@pradnyakuswara` scope at the GitHub registry in your project's `.npmrc`:

```ini
@pradnyakuswara:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

`GITHUB_TOKEN` must be a personal access token with the `read:packages` scope. Then install:

```bash
pnpm add @pradnyakuswara/ui
```

Peer dependencies: `react` and `react-dom` (v18 or v19).

## Usage

Import the styles once, at your app entry point:

```tsx
import "@pradnyakuswara/ui/styles.css";
```

Then use the components:

```tsx
import { Button } from "@pradnyakuswara/ui";

export default function App() {
  return <Button>Click me</Button>;
}
```

## Development

```bash
pnpm install
pnpm --filter @pradnyakuswara/ui test
pnpm --filter @pradnyakuswara/ui build
```
