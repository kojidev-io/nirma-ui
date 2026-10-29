# Koji Design System (`@pradnyakuswara/ui`)

> **Filosofi Utama: Quiet Precision, Tactile Depth, Zero AI Slop.**  
> **Koji** (麹) terinspirasi dari presisi organik dan ketenangan material alami—memadukan kedalaman permukaan **Obsidian / Slate-Jade** (pada mode gelap) dan **Warm Architectural Stone** (pada mode terang) dengan aksen **Deep Jade (`#059669`)** yang terkalibrasi.

Dokumen ini menjadi sumber kebenaran tunggal (*Single Source of Truth*) untuk arsitektur **Design Token**, aturan tipografi, anatomi komponen, dan **Anti-Slop Guardrails** pada ekosistem `@pradnyakuswara/ui`.

---

## 1. Prinsip Anti-AI Slop (Design Guardrails)

UI hasil generator AI umumnya mudah dikenali karena berlebihan menggunakan efek kosmetik yang murah (*visual gimmicks*). **Koji Design System** secara tegas menolak pola-pola tersebut dan menggantinya dengan ketajaman rekayasa (*engineered craft*):

| Ciri "AI Slop" (Dilarang) | Standar Koji Design System (Wajib) |
| :--- | :--- |
| **Emoji sebagai Ikon UI** (`🔤 Input`, `📅 Date`, `🛠️`) di navigasi, tombol, atau empty state. | Gunakan **1.75px stroke monoline SVG** berukuran `14px–16px` dengan warna `--text-muted` yang berubah mengikuti state. |
| **Neon Colored Glow** (`box-shadow: 0 4px 14px rgba(5,150,105,0.4)`) pada tombol, switch, atau checkbox aktif. | Gunakan **Tactile Physical Bevel** (`inset 0 1px 0 rgba(255,255,255,0.16)`) dan bayangan gravitasi netral yang tipis (`0 1px 2px rgba(0,0,0,0.2)`). |
| **Bouncy Hover Lift** (`transform: translateY(-2px)` atau `scale(1.04)`) saat kursor menyentuh tombol atau kartu. | Gunakan **pergeseran kontras border** (`--ui-primary-border-hover`) dan perubahan luminansi latar secara instan (`0.12s–0.2s`). |
| **Pastel Mint Wash** pada Light Mode (mewarnai seluruh kanvas dengan hijau muda `#f0fdf4`). | Gunakan **Warm Stone / Architectural Paper** (`#f8faf9` / `#f3f5f4`) yang netral; biarkan warna *Deep Jade* hanya muncul pada titik fokus interaktif. |
| **Hardcoded Dark Palette** (`#1e293b`, `#94a3b8`, `rgba(255,255,255,0.08)`) di dalam komponen yang merusak kontras Light Mode. | Seluruh warna komponen **wajib** merujuk ke token semantik (`--control-bg`, `--text-secondary`, `--border-color`, `--bg-subtle`). |
| **Animasi Berlebihan / Gimmick** (titik dua jam berkedip terus-menerus, gradien warna-warni di logo/teks). | Transisi fungsional berbasis kurva `--ease-standard` (`cubic-bezier(0.2, 0, 0, 1)`) atau `--ease-out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`). |

---

## 2. Arsitektur Design Token

Seluruh token didefinisikan di `packages/ui/src/tokens.css` (otomatis terbundel ke `@pradnyakuswara/ui/styles.css`) dan `apps/web/src/index.css`. Tema dikendalikan melalui atribut `data-theme="dark"` (default) atau `data-theme="light"` pada elemen `:root`.

### 2.1 Surface & Background Hierarchy
Koji menggunakan pemisahan lapis permukaan (*surface layering*) melalui perbedaan luminansi halus dan garis batas `1px` (*hairline border*), bukan bayangan tebal.

| Token | Dark Mode (`Obsidian Slate`) | Light Mode (`Architectural Stone`) | Peruntukan |
| :--- | :--- | :--- | :--- |
| `--bg-base` | `#090d0f` | `#f8faf9` | Latar belakang dasar dokumen (`<body>`) |
| `--bg-sidebar` | `#0c1114` | `#f3f5f4` | Navigasi samping / panel sekunder |
| `--bg-canvas` | `#0b1012` | `#f4f6f5` | Area sandbox / kanvas kerja |
| `--bg-surface` | `#10171a` | `#ffffff` | Permukaan utama untuk `Card`, `Calendar`, `Accordion`, `Popover` |
| `--bg-elevated` | `#141d21` | `#ffffff` | Elemen melayang di atas surface (Modal, Dropdown, Tooltip) |
| `--bg-subtle` | `rgba(255, 255, 255, 0.035)` | `rgba(15, 23, 42, 0.035)` | Latar input `filled`, footer kartu, badge default, atau bar pasif |
| `--control-bg` | `#121a1e` | `#ffffff` | Latar kontrol form (`Input`, `Select`, `Textarea`, `Switch`, `Kbd`) |
| `--control-hover` | `rgba(255, 255, 255, 0.05)` | `rgba(15, 23, 42, 0.04)` | State hover untuk item navigasi, tombol `ghost`, dan trigger |

### 2.2 Typography & Ink Hierarchy
Menjaga keterbacaan tingkat tinggi pada kepadatan informasi tinggi (*high-density UI*).

| Token | Dark Mode | Light Mode | Peruntukan |
| :--- | :--- | :--- | :--- |
| `--text-primary` | `#f1f5f9` | `#0f172a` | Judul, label input, nilai aktif, teks utama |
| `--text-secondary` | `#94a3b8` | `#475569` | Deskripsi kartu, konten accordion, navigasi tidak aktif |
| `--text-muted` | `#64748b` | `#64748b` | Placeholder, helper text, teks dinonaktifkan, ikon dekoratif |
| `--control-text` | `#f1f5f9` | `#0f172a` | Teks di dalam kontrol interaktif |

### 2.3 Borders & Hairlines
Garis pembatas struktural yang menjaga ketegasan geometri antarmuka:

| Token | Dark Mode | Light Mode | Peruntukan |
| :--- | :--- | :--- | :--- |
| `--border-color` | `rgba(255, 255, 255, 0.085)` | `rgba(15, 23, 42, 0.10)` | Border standar untuk `Card`, `Input`, `Select`, `Sidebar` |
| `--border-subtle` | `rgba(255, 255, 255, 0.045)` | `rgba(15, 23, 42, 0.05)` | Garis pemisah internal (header/footer kartu, baris tabel) |

### 2.4 Brand & Primary Action Tokens (`Koji Deep Jade`)
Warna aksen utama digunakan secara hemat dan terukur hanya untuk menandai aksi primer, state aktif/terpilih, dan indikator fokus.

| Token | Dark Mode | Light Mode | Peruntukan |
| :--- | :--- | :--- | :--- |
| `--ui-primary` | `#059669` | `#059669` | Fill utama `Button` primary, `Checkbox`/`Switch` aktif, tanggal terpilih |
| `--ui-primary-hover` | `#047857` | `#047857` | State hover pada tombol/aksi primer |
| `--ui-primary-active` | `#065f46` | `#065f46` | State active/pressed pada tombol primer |
| `--ui-primary-fg` | `#ffffff` | `#ffffff` | Kontras teks di atas latar `--ui-primary` |
| `--ui-primary-text` | `#34d399` | `#047857` | Teks beraksen jade (link, tab aktif, badge primary, indikator hari ini) |
| `--ui-primary-subtle` | `rgba(5, 150, 105, 0.12)` | `rgba(5, 150, 105, 0.08)` | Latar halus untuk item aktif, rentang tanggal (`rangeBetween`), chip aktif |
| `--ui-primary-border` | `rgba(16, 185, 129, 0.28)` | `rgba(5, 150, 105, 0.25)` | Border pada elemen aktif / tombol `outline` |
| `--ui-primary-border-hover`| `rgba(16, 185, 129, 0.45)` | `rgba(5, 150, 105, 0.42)` | Border saat elemen di-hover |
| `--ui-primary-ring` | `rgba(16, 185, 129, 0.28)` | `rgba(5, 150, 105, 0.22)` | Cincin fokus aksesibilitas (`0 0 0 3px var(--ui-primary-ring)`) |

### 2.5 Secondary Action Tokens
Digunakan pada aksi sekunder yang netral namun tetap memiliki struktur jelas:

| Token | Dark Mode | Light Mode |
| :--- | :--- | :--- |
| `--ui-secondary` | `rgba(255, 255, 255, 0.045)` | `#f3f5f4` |
| `--ui-secondary-hover` | `rgba(255, 255, 255, 0.08)` | `#e7ecea` |
| `--ui-secondary-border` | `rgba(255, 255, 255, 0.10)` | `rgba(15, 23, 42, 0.12)` |
| `--ui-secondary-border-hover` | `rgba(255, 255, 255, 0.18)` | `rgba(15, 23, 42, 0.22)` |
| `--ui-secondary-fg` | `#e2e8f0` | `#0f172a` |

### 2.6 Semantic Status Tokens
Token semantik untuk umpan balik sistem, validasi form, dan status operasional:

| Status | Token | Dark Mode | Light Mode |
| :--- | :--- | :--- | :--- |
| **Success** | `--ui-success` | `#34d399` | `#047857` |
| | `--ui-success-subtle` | `rgba(16, 185, 129, 0.12)` | `rgba(5, 150, 105, 0.10)` |
| | `--ui-success-border` | `rgba(16, 185, 129, 0.25)` | `rgba(5, 150, 105, 0.25)` |
| **Warning** | `--ui-warning` | `#fbbf24` | `#b45309` |
| | `--ui-warning-subtle` | `rgba(245, 158, 11, 0.12)` | `rgba(245, 158, 11, 0.12)` |
| | `--ui-warning-border` | `rgba(245, 158, 11, 0.25)` | `rgba(245, 158, 11, 0.30)` |
| **Danger** | `--ui-danger` | `#f87171` | `#dc2626` |
| | `--ui-danger-subtle` | `rgba(239, 68, 68, 0.12)` | `rgba(239, 68, 68, 0.09)` |
| | `--ui-danger-border` | `rgba(239, 68, 68, 0.28)` | `rgba(239, 68, 68, 0.28)` |
| | `--ui-danger-ring` | `rgba(239, 68, 68, 0.22)` | `rgba(239, 68, 68, 0.18)` |

---

## 3. Tipografi & Skala Kepadatan (High-Density Scale)

Koji dirancang untuk aplikasi web modern, dashboard analitik, dan *developer tools* yang mengutamakan efisiensi ruang layar.

### 3.1 Font Stacks (`data-font`)
* **Sans-Serif Default (`geist`)**: `'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
* **Alternatif Sans (`inter` / `jakarta`)**: `'Inter'` (standar aplikasi SaaS) atau `'Plus Jakarta Sans'`
* **Monospace (`--font-mono`)**: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace` — wajib digunakan untuk potongan kode, nomor versi, shortcut `<Kbd>`, dan metrik teknis.

### 3.2 Aturan Tipografi
1. **Base Font Size**: `14px` pada `:root` dengan `line-height: 1.45` dan `letter-spacing: -0.01em`.
2. **Tabular Numerals**: Setiap komponen yang menampilkan angka dinamis (jam pada `TimePicker`, penghitung karakter `Textarea`, tanggal `Calendar`, metrik latensi) **wajib** menerapkan `font-variant-numeric: tabular-nums` agar tata letak tidak bergeser saat nilai berubah.
3. **Hirarki Ukuran Teks**:
   * **Section Eyebrow / Group Title**: `0.625rem` (`10px`), `font-weight: 600`, `uppercase`, `letter-spacing: 0.07em`, warna `--text-muted`.
   * **Helper / Error / Badge SM**: `0.72rem–0.78rem` (`11.5px–12.5px`).
   * **Control & Body Default (`sm`–`md`)**: `0.8125rem–0.875rem` (`13px–14px`).
   * **Card Title / Section Heading**: `1.05rem` (`16.8px`), `font-weight: 600`, `letter-spacing: -0.015em`.
   * **Page Title**: `1.625rem` (`26px`), `font-weight: 750`, `letter-spacing: -0.025em`.

---

## 4. Dimensi, Radius & Elevasi Taktil

### 4.1 Standar Tinggi Kontrol (`Control Heights`)
Seluruh elemen form dan tombol (`Button`, `Input`, `Select`, `DatePicker`, `TimePicker`, `DateTimePicker`) wajib memiliki tinggi yang identik agar sejajar sempurna ketika disusun berdampingan dalam satu baris:

| Ukuran | Tinggi (`height`) | Padding Horizontal | Ukuran Font |
| :--- | :--- | :--- | :--- |
| **`sm`** | `32px` | `0.75rem` (`12px`) | `0.8125rem` (`13px`) |
| **`md`** *(Default)* | `40px` | `0.875rem–1rem` (`14px–16px`) | `0.875rem` (`14px`) |
| **`lg`** | `48px` | `1rem–1.25rem` (`16px–20px`) | `1rem` (`16px`) |

*Komponen pendukung mengikuti skala proporsional:*
* **Badge**: `sm` (`20px`), `md` (`24px`), `lg` (`28px`)
* **FilterChip**: `sm` (`26px`), `md` (`32px`), `lg` (`38px`)
* **Checkbox & Radio**: `sm` (`16px`), `md` (`20px`), `lg` (`24px`)
* **Switch**: `sm` (`34×20px`), `md` (`44×24px`), `lg` (`54×30px`)
* **Avatar**: `xs` (`24px`), `sm` (`32px`), `md` (`40px`), `lg` (`48px`), `xl` (`64px`)

### 4.2 Skala Border Radius
Hindari mencampur radius yang terlalu bulat dengan radius tajam dalam satu komponen yang sama. Gunakan hierarki berikut:
* `--radius-xs` (`4px`): Indikator internal, badge versi/status, segmen waktu.
* `--radius-sm` (`6px`): Item navigasi, sel kalender (`dayCell`), tombol preset, `<Kbd>`, `Checkbox`.
* `--radius-md` (`8px`): Standar utama untuk `Button`, `Input`, `Select`, `Textarea`, dan trigger picker.
* `--radius-lg` (`10px`): Kontainer menengah seperti `Card`, `Accordion`, `ChatBubble`, `Radio` (card variant).
* `--radius-xl` (`12px`): Popover mengambang (`Calendar`, `TimeView`, `DateTimePicker`).
* `--radius-full` (`9999px`): Khusus untuk elemen kapsul (`Switch`, `FilterChip`, `Badge`, `Avatar` circle).

### 4.3 Tactile Elevation (Cara Membuat Kedalaman Tanpa Glow)
* **Primary Button Bevel**:
  ```css
  border: 1px solid rgba(0, 0, 0, 0.12);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 1px 2px var(--ui-primary-shadow);
  ```
* **Hardware Key (`<Kbd>`)**:
  ```css
  border: 1px solid var(--border-color);
  border-bottom-width: 2px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 1px 1px rgba(0, 0, 0, 0.08);
  ```
* **Floating Popover (`Calendar`, `TimePicker`)**:
  ```css
  background-color: var(--bg-surface);
  border: 1px solid var(--border-color);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.25), 0 8px 10px -6px rgba(0, 0, 0, 0.2);
  ```

---

## 5. Panduan Penggunaan & Kustomisasi

### 5.1 Mengimpor Sistem Desain
```tsx
// Mengimpor seluruh token Koji (:root dark/light) sekaligus style komponen
import "@pradnyakuswara/ui/styles.css";
import { Button, Input, Card } from "@pradnyakuswara/ui";
```

### 5.2 Mengubah Tema (`Dark` / `Light`) & Font
```ts
// Mengaktifkan Light Mode (Warm Architectural Stone)
document.documentElement.setAttribute("data-theme", "light");

// Mengaktifkan Dark Mode (Obsidian & Slate-Jade)
document.documentElement.setAttribute("data-theme", "dark");

// Mengganti tipografi utama ('geist' | 'inter' | 'jakarta' | 'system')
document.documentElement.setAttribute("data-font", "geist");
```

### 5.3 Checklist Saat Menambahkan Komponen Baru
Sebelum merilis komponen baru ke dalam `packages/ui`, pastikan:
- [ ] **Zero Hardcoded Slate/White**: Tidak ada warna `#1e293b`, `#0f172a`, `#94a3b8`, atau `rgba(255,255,255,...)` untuk permukaan/teks tanpa dibungkus `var(--token, fallback)`.
- [ ] **Light Mode Parity**: Uji komponen pada `data-theme="light"`—pastikan border tetap terlihat jelas dan teks memenuhi kontras WCAG AA.
- [ ] **No Bouncy Transforms**: Jangan gunakan `transform: translateY(...)` atau `scale(...)` pada state `:hover` kontrol standar.
- [ ] **Focus Ring Konsisten**: Gunakan `:focus-visible` dengan `box-shadow: 0 0 0 3px var(--ui-primary-ring)`.
- [ ] **No Emoji Icons**: Gunakan SVG monoline `strokeWidth="1.75"` yang mewarisi `currentColor`.

