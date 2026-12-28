---
"@kojidev-io/nirma-ui": minor
---

Visual refresh and consistency pass.

- Radius: controls and menu items are 8px, cards and floating panels 12px (was 2–6px, and inputs did not match buttons). `--radius-field` and `--radius-selector` are now defined in the default stylesheet, so override `--radius-field` to restyle controls.
- Control heights are 32 / 36 / 44px across buttons, inputs, pickers, combobox, toggle and pagination, and now follow the theme `size` setting.
- Form labels, helper text and errors share one type scale.
- Hoverable cards no longer lift, and toasts use a status dot instead of a thick left border.
