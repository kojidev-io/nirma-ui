# UI

A monorepo for `@pradnyakuswara/ui`, a React component library built on a design-token based design system, plus the documentation app that showcases it.

## Repository structure

| Path          | Description                                                        |
| ------------- | ------------------------------------------------------------------ |
| `packages/ui` | The published component library (`@pradnyakuswara/ui`)             |
| `apps/web`    | Documentation and playground app (Vite + React)                    |
| `.changeset`  | Pending release notes managed by [Changesets](https://github.com/changesets/changesets) |

The workspace is managed with [pnpm](https://pnpm.io) and orchestrated by [Turborepo](https://turborepo.com).

## Getting started

Requirements: Node.js (LTS) and pnpm 12.

```bash
pnpm install
pnpm dev      # start the docs app and the library in watch mode
pnpm build    # build every package
pnpm lint
```

Run the library tests and type check:

```bash
pnpm --filter @pradnyakuswara/ui test
pnpm --filter @pradnyakuswara/ui exec tsc --noEmit
```

## Using the library

```bash
pnpm add @pradnyakuswara/ui
```

Import the styles once at your app entry point, then use the components:

```tsx
import "@pradnyakuswara/ui/styles.css";
import { Button } from "@pradnyakuswara/ui";

export default function App() {
  return <Button>Click me</Button>;
}
```

See [`packages/ui/README.md`](./packages/ui/README.md) for more details. Peer dependencies: `react` and `react-dom` (v18 or v19).

## Contributing and releasing

Releases are managed with Changesets. After adding or changing a component:

```bash
pnpm changeset            # describe the change and choose patch / minor / major
git add -A && git commit -m "feat: ..."
pnpm version-packages     # bump versions and update the changelog
git add -A && git commit -m "chore: version packages"
pnpm release              # build and publish
git push origin main --follow-tags
```

Changes that do not affect the published package, such as this README or the docs app, do not need a release.

## License

ISC
