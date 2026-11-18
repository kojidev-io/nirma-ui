# @pradnyakuswara/ui

## 0.2.0

### Minor Changes

- df2ce5e: Add i18n: `I18nProvider`, `useMessages`, and `useLocale` with built-in Indonesian (default), English, and Japanese component text. Default Indonesian labels are unchanged, except a few that were English or are now more consistent: `Input` clear button ("Hapus isi"), `FilterChip` remove ("Hapus filter"), `Textarea` counter ("karakter"), and the `Calendar` today button ("Hari ini").
  
  Also: `Combobox` gains `multiple` (chips, `values` / `onValuesChange`, `maxSelected`), `searchable={false}`, `closeOnSelect`, and `aria-label`; `DropdownMenu` items accept `children` for nested submenus (hover/click, ArrowRight/ArrowLeft/Esc).
  
  New components: `ContextMenu`, `AlertDialog`, `Field` / `Fieldset`, `Menubar`, `MegaMenu`, and `ColorPicker`. `Table` gains `resizableColumns`, `stickyFirstColumn`, `renderSubRow`, and `virtualize` (with `rowHeight` / `height`). `Button` gains a `danger` variant.

## 0.1.2

### Patch Changes

- ca9fc1a: mengedit readme.md

## 0.1.1

### Patch Changes

- 169ccf8: Polish package metadata: add README, description, keywords and repository links, mark CSS as side-effect, and split type declarations per import/require condition in `exports`.
- 52c69f0: readme.md
  Polish package metadata.

## 0.1.0

### Minor Changes

- 6e42282: Rilis perdana: sistem desain baru, komponen formulir, data, dan navigasi (termasuk Calendar, DatePicker, Table, CommandPalette, Navbar, Sidebar), serta unit test untuk seluruh komponen.
