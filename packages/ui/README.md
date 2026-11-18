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
