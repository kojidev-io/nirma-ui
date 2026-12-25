import { useState } from "react";
import {
  AlertDialog,
  Button,
  Checkbox,
  ColorPicker,
  ContextMenu,
  Field,
  Fieldset,
  MegaMenu,
  Menubar,
  Slider,
  type DropdownMenuItem,
  type MegaMenuItem,
  type MenubarMenu,
} from "@kojidev-io/nirma-ui";
import { Check, Page, Select } from "./ExtraPages";
import { useT } from "../i18n";

type Size = "sm" | "md" | "lg";

const icon = (d: string) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

// ---------------------------------------------------------------- ContextMenu
export function ContextMenuPage() {
  const t = useT();
  const [disabled, setDisabled] = useState(false);
  const [last, setLast] = useState("—");
  const pick = (label: string) => () => setLast(label);
  const items: DropdownMenuItem[] = [
    { label: t("Buka"), onSelect: pick(t("Buka")) },
    { label: t("Ubah nama"), onSelect: pick(t("Ubah nama")) },
    {
      label: t("Bagikan"),
      children: [
        { label: t("Email"), onSelect: pick(t("Email")) },
        { label: t("Salin tautan"), onSelect: pick(t("Salin tautan")) },
      ],
    },
    { separator: true },
    { label: t("Hapus"), danger: true, onSelect: pick(t("Hapus")) },
  ];
  return (
    <Page
      crumb={t("Overlay")}
      title="Context Menu"
      desc={t("Menu yang muncul di posisi kursor saat klik kanan. Mendukung submenu, keyboard (Shift+F10 atau tombol Menu), dan tetap berada di dalam layar.")}
      tab="contextmenu"
      toolbar={<Check label="disabled" checked={disabled} onChange={setDisabled} />}
      canvas={
        <div style={{ width: "100%" }}>
          <ContextMenu items={items} disabled={disabled} tabIndex={0} style={{ outlineOffset: 2 }}>
            <div
              style={{
                display: "grid",
                placeItems: "center",
                minHeight: 180,
                border: "1px dashed var(--border-color)",
                borderRadius: "var(--radius-md)",
                color: "var(--text-secondary)",
                fontSize: 14,
              }}
            >
              {t("Klik kanan di area ini")}
            </div>
          </ContextMenu>
          <p style={{ marginTop: 12, opacity: 0.7, fontSize: 13 }}>
            {t("Dipilih:")} {last}
          </p>
        </div>
      }
      code={`<ContextMenu${disabled ? "\n  disabled" : ""}
  items={[
    { label: "Buka", onSelect: open },
    { label: "Ubah nama", onSelect: rename },
    {
      label: "Bagikan",
      children: [
        { label: "Email", onSelect: shareEmail },
        { label: "Salin tautan", onSelect: copyLink },
      ],
    },
    { separator: true },
    { label: "Hapus", danger: true, onSelect: remove },
  ]}
>
  <div className="file-card">Klik kanan di area ini</div>
</ContextMenu>`}
    />
  );
}

// ---------------------------------------------------------------- AlertDialog
export function AlertDialogPage() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [variant, setVariant] = useState<"default" | "danger">("danger");
  const [asyncConfirm, setAsyncConfirm] = useState(false);
  const [overlay, setOverlay] = useState(false);
  const [result, setResult] = useState("—");
  const danger = variant === "danger";
  return (
    <Page
      crumb={t("Overlay")}
      title="Alert Dialog"
      desc={t("Dialog konfirmasi untuk tindakan penting. Fokus awal di tombol batal, tidak tertutup oleh klik overlay, dan onConfirm boleh async (tombol menampilkan loading).")}
      tab="alertdialog"
      toolbar={
        <>
          <Select label="variant" value={variant} options={["default", "danger"] as const} onChange={setVariant} />
          <Check label={t("onConfirm async")} checked={asyncConfirm} onChange={setAsyncConfirm} />
          <Check label="closeOnOverlayClick" checked={overlay} onChange={setOverlay} />
        </>
      }
      canvas={
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <Button variant={danger ? "danger" : "primary"} onClick={() => setOpen(true)}>
            {danger ? t("Hapus proyek") : t("Terbitkan perubahan")}
          </Button>
          <span style={{ opacity: 0.7, fontSize: 13 }}>
            {t("Hasil:")} {result}
          </span>
          <AlertDialog
            open={open}
            variant={variant}
            closeOnOverlayClick={overlay}
            title={danger ? t("Hapus proyek?") : t("Terbitkan perubahan?")}
            description={danger ? t("Semua berkas dan riwayat versi di dalam proyek ini akan dihapus permanen.") : t("Perubahan akan langsung terlihat oleh semua anggota tim.")}
            confirmLabel={danger ? t("Hapus") : t("Terbitkan")}
            onCancel={() => {
              setOpen(false);
              setResult(t("Dibatalkan"));
            }}
            onConfirm={async () => {
              if (asyncConfirm) await new Promise((r) => setTimeout(r, 1500));
              setOpen(false);
              setResult(t("Dikonfirmasi"));
            }}
          />
        </div>
      }
      code={`<AlertDialog
  open={open}
  variant="${variant}"${overlay ? "\n  closeOnOverlayClick" : ""}
  title="${danger ? "Hapus proyek?" : "Terbitkan perubahan?"}"
  description="${danger ? "Semua berkas dan riwayat versi akan dihapus permanen." : "Perubahan akan langsung terlihat oleh semua anggota tim."}"
  confirmLabel="${danger ? "Hapus" : "Terbitkan"}"
  onCancel={() => setOpen(false)}
  onConfirm={${asyncConfirm ? "async () => {\n    await removeProject(); // tombol loading sampai selesai\n    setOpen(false);\n  }" : "() => {\n    removeProject();\n    setOpen(false);\n  }"}}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Field
export function FieldPage() {
  const t = useT();
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">("vertical");
  const [required, setRequired] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [hasDesc, setHasDesc] = useState(true);
  const [value, setValue] = useState(40);
  return (
    <Page
      crumb="Forms & Inputs"
      title="Field"
      desc={t("Pembungkus label, deskripsi, dan error untuk kontrol apa pun (Slider, Select, input native, dll.). Otomatis menghubungkan id, aria-describedby, aria-invalid, dan aria-required.")}
      tab="field"
      toolbar={
        <>
          <Select label={t("Orientation")} value={orientation} options={["vertical", "horizontal"] as const} onChange={setOrientation} />
          <Check label="required" checked={required} onChange={setRequired} />
          <Check label="error" checked={hasError} onChange={setHasError} />
          <Check label="description" checked={hasDesc} onChange={setHasDesc} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 560, display: "grid", gap: 24 }}>
          <Field
            label={t("Volume notifikasi")}
            orientation={orientation}
            required={required}
            description={hasDesc ? t("Atur seberapa keras suara notifikasi.") : undefined}
            error={hasError ? t("Volume tidak boleh 0.") : undefined}
          >
            <Slider value={value} onValueChange={setValue} min={0} max={100} showValue />
          </Field>
          <Fieldset legend={t("Kirim notifikasi lewat")} description={t("Pilih minimal satu saluran.")} bordered>
            <Checkbox label="Email" defaultChecked />
            <Checkbox label="Push" />
            <Checkbox label="SMS" />
          </Fieldset>
        </div>
      }
      code={`<Field
  label="Volume notifikasi"${orientation === "horizontal" ? '\n  orientation="horizontal"' : ""}${required ? "\n  required" : ""}${hasDesc ? '\n  description="Atur seberapa keras suara notifikasi."' : ""}${hasError ? '\n  error="Volume tidak boleh 0."' : ""}
>
  <Slider value={volume} onValueChange={setVolume} />
</Field>

{/* children juga boleh fungsi untuk kontrol kustom */}
<Field label="Cari">{(control) => <input {...control} />}</Field>

<Fieldset legend="Kirim notifikasi lewat" bordered>
  <Checkbox label="Email" />
  <Checkbox label="Push" />
</Fieldset>`}
    />
  );
}

// ---------------------------------------------------------------- Menubar
export function MenubarPage() {
  const t = useT();
  const [last, setLast] = useState("—");
  const pick = (label: string) => () => setLast(label);
  const menus: MenubarMenu[] = [
    {
      label: t("Berkas"),
      items: [
        { label: t("Baru"), onSelect: pick(t("Baru")) },
        { label: t("Buka..."), onSelect: pick(t("Buka...")) },
        {
          label: t("Ekspor"),
          children: [
            { label: "PDF", onSelect: pick("PDF") },
            { label: "PNG", onSelect: pick("PNG") },
          ],
        },
        { separator: true },
        { label: t("Keluar"), danger: true, onSelect: pick(t("Keluar")) },
      ],
    },
    {
      label: t("Edit"),
      items: [
        { label: t("Urungkan"), onSelect: pick(t("Urungkan")) },
        { label: t("Ulangi"), onSelect: pick(t("Ulangi")) },
        { separator: true },
        { label: t("Salin"), onSelect: pick(t("Salin")) },
        { label: t("Tempel"), onSelect: pick(t("Tempel")) },
      ],
    },
    {
      label: t("Lihat"),
      items: [
        { label: t("Perbesar"), onSelect: pick(t("Perbesar")) },
        { label: t("Perkecil"), onSelect: pick(t("Perkecil")) },
      ],
    },
    { label: t("Bantuan"), disabled: true, items: [] },
  ];
  return (
    <Page
      crumb={t("Navigation")}
      title="Menubar"
      desc={t("Bar menu ala aplikasi desktop: klik untuk membuka, lalu hover atau panah kiri/kanan untuk berpindah antar menu. Setiap menu mendukung submenu.")}
      tab="menubar"
      canvas={
        <div style={{ width: "100%", minHeight: 240 }}>
          <Menubar menus={menus} aria-label={t("Menu aplikasi")} />
          <p style={{ marginTop: 12, opacity: 0.7, fontSize: 13 }}>
            {t("Dipilih:")} {last}
          </p>
        </div>
      }
      code={`<Menubar
  aria-label="Menu aplikasi"
  menus={[
    {
      label: "Berkas",
      items: [
        { label: "Baru", onSelect: newFile },
        { label: "Ekspor", children: [{ label: "PDF", onSelect: exportPdf }] },
        { separator: true },
        { label: "Keluar", danger: true, onSelect: quit },
      ],
    },
    { label: "Edit", items: [{ label: "Salin", onSelect: copy }] },
    { label: "Bantuan", disabled: true, items: [] },
  ]}
/>`}
    />
  );
}

// ---------------------------------------------------------------- MegaMenu
export function MegaMenuPage() {
  const t = useT();
  const [hover, setHover] = useState(true);
  const items: MegaMenuItem[] = [
    {
      label: t("Produk"),
      sections: [
        {
          title: t("Komponen"),
          links: [
            { label: "Button", description: t("Aksi utama dan sekunder"), icon: icon("M4 8h16v8H4z"), href: "#button" },
            { label: "Table", description: t("Data besar dengan sorting dan pagination"), icon: icon("M3 5h18v14H3zM3 10h18M9 5v14"), href: "#table" },
            { label: "Combobox", description: t("Pilih satu atau banyak dengan pencarian"), icon: icon("M4 7h16v10H4zM14 11l2 2 2-2"), href: "#combobox" },
          ],
        },
        {
          title: t("Navigasi"),
          links: [
            { label: "Menubar", description: t("Menu ala aplikasi desktop"), icon: icon("M3 6h18M3 12h18M3 18h18"), href: "#menubar" },
            { label: "Command Palette", description: t("Pencarian perintah cepat"), icon: icon("m21 21-4.3-4.3M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z"), href: "#command" },
          ],
        },
      ],
      featured: (
        <>
          <strong style={{ fontSize: 14 }}>{t("Baru: ColorPicker")}</strong>
          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{t("Pilih warna dengan area, hue, hex, dan preset.")}</span>
        </>
      ),
    },
    {
      label: t("Sumber daya"),
      sections: [
        {
          links: [
            { label: t("Dokumentasi"), description: t("Panduan dan referensi API"), href: "#docs" },
            { label: t("Token desain"), description: t("Warna, tipografi, dan spasi"), href: "#tokens" },
            { label: "Changelog", href: "#changelog" },
          ],
        },
      ],
    },
    { label: t("Harga"), href: "#pricing" },
  ];
  return (
    <Page
      crumb={t("Navigation")}
      title="Mega Menu"
      desc={t("Navigasi dengan panel lebar berkolom (judul, tautan berdeskripsi, dan konten sorotan). Dibuka lewat hover, klik, atau panah bawah; Esc menutup.")}
      tab="megamenu"
      toolbar={<Check label="openOnHover" checked={hover} onChange={setHover} />}
      canvas={
        <div style={{ width: "100%", minHeight: 340 }}>
          <MegaMenu items={items} openOnHover={hover} aria-label={t("Navigasi utama")} />
        </div>
      }
      code={`<MegaMenu${hover ? "" : "\n  openOnHover={false}"}
  items={[
    {
      label: "Produk",
      sections: [
        {
          title: "Komponen",
          links: [
            { label: "Button", description: "Aksi utama dan sekunder", icon: <ButtonIcon />, href: "/button" },
            { label: "Table", description: "Data besar", href: "/table" },
          ],
        },
        { title: "Navigasi", links: [{ label: "Menubar", href: "/menubar" }] },
      ],
      featured: <p>Baru: ColorPicker</p>,
    },
    { label: "Harga", href: "/pricing" },
  ]}
/>`}
    />
  );
}

// ---------------------------------------------------------------- ColorPicker
export function ColorPickerPage() {
  const t = useT();
  const [color, setColor] = useState("#2563eb");
  const [size, setSize] = useState<Size>("md");
  const [presets, setPresets] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Forms & Inputs"
      title="Color Picker"
      desc={t("Pemilih warna dengan area saturasi/kecerahan, slider hue, input hex, dan preset. Nilai berupa hex #rrggbb; area bisa dioperasikan dengan panah keyboard.")}
      tab="colorpicker"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label={t("presets")} checked={presets} onChange={setPresets} />
          <Check label="error" checked={hasError} onChange={setHasError} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap", width: "100%", minHeight: 400 }}>
          <div style={{ width: 240 }}>
            <ColorPicker
              label={t("Warna brand")}
              value={color}
              onChange={setColor}
              size={size}
              presets={presets ? undefined : []}
              disabled={disabled}
              error={hasError ? t("Kontras warna terlalu rendah.") : undefined}
              helperText={t("Dipakai untuk tombol dan tautan.")}
            />
          </div>
          <div
            aria-label={t("Pratinjau")}
            style={{ width: 160, height: 96, borderRadius: "var(--radius-md)", background: color, border: "1px solid var(--border-color)", display: "grid", placeItems: "center", color: "#fff", fontSize: 13, textShadow: "0 1px 2px rgba(0,0,0,.4)" }}
          >
            {color}
          </div>
        </div>
      }
      code={`const [color, setColor] = useState("${color}");

<ColorPicker
  label="Warna brand"
  value={color}
  onChange={setColor}
  size="${size}"${presets ? "" : "\n  presets={[]}"}${disabled ? "\n  disabled" : ""}${hasError ? '\n  error="Kontras warna terlalu rendah."' : ""}
/>`}
    />
  );
}
