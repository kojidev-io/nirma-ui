# @pradnyakuswara/ui

React UI component library built on a design-token based design system.

## Installation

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

## Releasing

Releases use [Changesets](https://github.com/changesets/changesets):

1. Run `pnpm changeset` and describe the change.
2. Push to `main`; CI opens a "version packages" PR.
3. Merge that PR; CI publishes to npm.
