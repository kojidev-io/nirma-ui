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

## Internationalization (i18n)

Default component text (aria-labels, placeholders, month and weekday names, "Today", etc.) is available in
Indonesian (`id`, the default), English (`en`), and Japanese (`ja`). Wrap your app in `I18nProvider`:

```tsx
import { I18nProvider } from "@pradnyakuswara/ui";

<I18nProvider locale="ja">
  <App />
</I18nProvider>;
```

Override individual strings with the `messages` prop, e.g. `<I18nProvider locale="en" messages={{ close: "Dismiss" }}>`.
Props such as `placeholder` or `emptyMessage` still take precedence over the provider. Use `useMessages()` / `useLocale()`
to read the active strings in your own components.

## Development

```bash
pnpm install
pnpm --filter @pradnyakuswara/ui test
pnpm --filter @pradnyakuswara/ui build
```
