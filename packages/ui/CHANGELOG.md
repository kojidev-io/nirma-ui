# @kojidev-io/nirma-ui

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
