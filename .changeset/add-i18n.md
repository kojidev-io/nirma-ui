---
"@pradnyakuswara/ui": minor
---

Add i18n: `I18nProvider`, `useMessages`, and `useLocale` with built-in Indonesian (default), English, and Japanese component text. Default Indonesian labels are unchanged, except a few that were English or are now more consistent: `Input` clear button ("Hapus isi"), `FilterChip` remove ("Hapus filter"), `Textarea` counter ("karakter"), and the `Calendar` today button ("Hari ini").

Also: `Combobox` gains `multiple` (chips, `values` / `onValuesChange`, `maxSelected`), `searchable={false}`, `closeOnSelect`, and `aria-label`; `DropdownMenu` items accept `children` for nested submenus (hover/click, ArrowRight/ArrowLeft/Esc).

New components: `ContextMenu`, `AlertDialog`, `Field` / `Fieldset`, `Menubar`, `MegaMenu`, and `ColorPicker`. `Table` gains `resizableColumns`, `stickyFirstColumn`, `renderSubRow`, and `virtualize` (with `rowHeight` / `height`). `Button` gains a `danger` variant.
