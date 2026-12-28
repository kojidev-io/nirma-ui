# @kojidev-io/nirma-ui

## 2.0.0

### Major Changes

- 0f9a736: **Breaking:** the `batik` and `blueprint` themes are removed and replaced by `graphite` and `sage`. Change `theme="batik"` or `theme="blueprint"` (and any `data-theme` using those names) to one of the new themes.

### Minor Changes

- 0f9a736: New components: `Aura`, `Diff`, `Hover3DCard` and `HoverGallery`.
  
  On touch screens, buttons, inputs, pickers and menu items are now at least 44px tall.
- 0f9a736: Refreshed `coldchain` theme: deep ocean blue primary instead of near-black, 8px controls and 14px cards (was 4px and 8px), and lighter borders.
- 0f9a736: Visual refresh and consistency pass.
  
  - Radius: controls and menu items are 8px, cards and floating panels 12px (was 2–6px, and inputs did not match buttons). `--radius-field` and `--radius-selector` are now defined in the default stylesheet, so override `--radius-field` to restyle controls.
  - Control heights are 32 / 36 / 44px across buttons, inputs, pickers, combobox, toggle and pagination, and now follow the theme `size` setting.
  - Form labels, helper text and errors share one type scale.
  - Hoverable cards no longer lift, and toasts use a status dot instead of a thick left border.

### Patch Changes

- 0f9a736: Dark theme link blue and teal now match the logo (`#5b8cff`, `#22d3c5`).
- c817575: DateRangePicker shows the number of selected days in the language of I18nProvider.
- 831f310: ESM builds are split per component, so bundlers now drop the components you do not import (a `Button`-only import goes from about 46 KB to under 2 KB gzipped).

## 1.0.1

### Patch Changes

- aae2bd0: Add the "use client" directive for Next.js App Router, ship llms.txt (usage guide and component props), and expand the usage docs.

## 1.0.0

### Major Changes

- 72bafb2: Rilis pertama sebagai NirmaUI (`@kojidev-io/nirma-ui`), sebelumnya `@pradnyakuswara/ui`. Ganti nama paket di dependency dan import.
  
  
  Sistem tema: 6 tema bawaan, `ThemeProvider`, `createTheme`, `generateTheme`, `themeToCss`, dan `themes.css`. Padding, margin, tinggi kontrol, radius, dan tebal border komponen kini bisa diatur tema.
  
  Warna tema `light` dan `dark` berubah mengikuti logo NirmaUI: aksi utama biru `#1b4dd8`, tombol sekunder dan aksen toska.

## 0.2.1

### Patch Changes

- Fix the published build: CSS Modules were bundled as global CSS, so the class maps in `dist` were empty (`styles.button` was `undefined`) and components rendered without their class names, with unscoped selectors that could collide with other CSS. `*.module.css` is now compiled with esbuild's `local-css` loader through a small tsup plugin: class names are scoped per component (e.g. `Button_button`), the maps are populated in both the ESM and CJS bundles, and the styles still ship in `dist/index.css`. Also adds the missing `@keyframes fadeIn` to `CommandPalette`, which previously only animated by accident through a global keyframe from `Modal`.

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
