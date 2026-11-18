import { useState } from "react";
import {
  Breadcrumb,
  Button,
  Combobox,
  Drawer,
  DropdownMenu,
  Pagination,
  Popover,
  Separator,
  Skeleton,
  Slider,
  ToastProvider,
  useToast,
} from "@pradnyakuswara/ui";
import { Check, Page, Select } from "./ExtraPages";

type Size = "sm" | "md" | "lg";

// ---------------------------------------------------------------- Separator
export function SeparatorPage() {
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [label, setLabel] = useState(true);
  return (
    <Page
      crumb="Layout"
      title="Separator"
      desc="Garis pemisah tipis antar bagian konten, horizontal atau vertikal, dengan label opsional."
      tab="separator"
      toolbar={
        <>
          <Select label="Orientation" value={orientation} options={["horizontal", "vertical"] as const} onChange={setOrientation} />
          <Check label="label" checked={label} onChange={setLabel} />
        </>
      }
      canvas={
        orientation === "horizontal" ? (
          <div style={{ width: "100%", maxWidth: 420 }}>
            <p style={{ margin: "0 0 12px" }}>Masuk dengan email</p>
            <Separator label={label ? "atau" : undefined} />
            <p style={{ margin: "12px 0 0" }}>Lanjutkan dengan akun Google</p>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 16, height: 32 }}>
            <span>Beranda</span>
            <Separator orientation="vertical" />
            <span>Produk</span>
            <Separator orientation="vertical" />
            <span>Kontak</span>
          </div>
        )
      }
      code={
        orientation === "horizontal"
          ? `<Separator${label ? ' label="atau"' : ""} />`
          : `<Separator orientation="vertical" />`
      }
    />
  );
}

// ---------------------------------------------------------------- Breadcrumb
export function BreadcrumbPage() {
  const [separator, setSeparator] = useState("/");
  return (
    <Page
      crumb="Navigation"
      title="Breadcrumb"
      desc="Jejak navigasi hierarkis. Item terakhir otomatis menjadi halaman saat ini (aria-current)."
      tab="breadcrumb"
      toolbar={<Select label="Separator" value={separator} options={["/", "›", "→", "•"] as const} onChange={setSeparator} />}
      canvas={
        <Breadcrumb
          separator={separator}
          items={[
            { label: "Beranda", href: "#" },
            { label: "Komponen", href: "#" },
            { label: "Breadcrumb" },
          ]}
        />
      }
      code={`<Breadcrumb
  separator="${separator}"
  items={[
    { label: "Beranda", href: "/" },
    { label: "Komponen", href: "/components" },
    { label: "Breadcrumb" },
  ]}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Pagination
export function PaginationPage() {
  const [page, setPage] = useState(5);
  const [total, setTotal] = useState(20);
  const [sibling, setSibling] = useState(1);
  const [size, setSize] = useState<Size>("md");
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Navigation"
      title="Pagination"
      desc="Navigasi antar halaman dengan elipsis otomatis untuk jumlah halaman yang besar."
      tab="pagination"
      toolbar={
        <>
          <Select label="Size" value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <div className="tool-group">
            <label>totalPages:</label>
            <input type="number" className="select-control" min={1} max={200} value={total} onChange={(e) => setTotal(Math.max(1, Number(e.target.value)))} style={{ width: 80 }} />
          </div>
          <div className="tool-group">
            <label>siblingCount:</label>
            <input type="number" className="select-control" min={0} max={3} value={sibling} onChange={(e) => setSibling(Math.max(0, Number(e.target.value)))} style={{ width: 64 }} />
          </div>
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={<Pagination page={page} onPageChange={setPage} totalPages={total} siblingCount={sibling} size={size} disabled={disabled} />}
      code={`const [page, setPage] = useState(${page});

<Pagination
  page={page}
  onPageChange={setPage}
  totalPages={${total}}${sibling !== 1 ? `\n  siblingCount={${sibling}}` : ""}
  size="${size}"${disabled ? "\n  disabled" : ""}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Slider
export function SliderPage() {
  const [value, setValue] = useState(40);
  const [size, setSize] = useState<Size>("md");
  const [step, setStep] = useState(1);
  const [showValue, setShowValue] = useState(true);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Form & Inputs"
      title="Slider"
      desc="Pemilih nilai numerik dalam rentang. Dibangun di atas input range native sehingga keyboard dan screen reader bekerja bawaan."
      tab="slider"
      toolbar={
        <>
          <Select label="Size" value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <div className="tool-group">
            <label>step:</label>
            <input type="number" className="select-control" min={1} max={50} value={step} onChange={(e) => setStep(Math.max(1, Number(e.target.value)))} style={{ width: 64 }} />
          </div>
          <Check label="showValue" checked={showValue} onChange={setShowValue} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Slider label="Volume" value={value} onValueChange={setValue} step={step} size={size} showValue={showValue} disabled={disabled} />
        </div>
      }
      code={`<Slider
  label="Volume"
  value={value}
  onValueChange={setValue}${step !== 1 ? `\n  step={${step}}` : ""}
  size="${size}"${showValue ? "\n  showValue" : ""}${disabled ? "\n  disabled" : ""}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Drawer
export function DrawerPage() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right" | "top" | "bottom">("right");
  const [size, setSize] = useState<Size>("md");
  const [overlay, setOverlay] = useState(true);
  return (
    <Page
      crumb="Overlay"
      title="Drawer"
      desc="Panel yang meluncur dari tepi layar, untuk detail, filter, atau formulir tanpa meninggalkan halaman. Berbagi perilaku fokus dengan Modal."
      tab="drawer"
      toolbar={
        <>
          <Select label="Side" value={side} options={["left", "right", "top", "bottom"] as const} onChange={setSide} />
          <Select label="Size" value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="closeOnOverlayClick" checked={overlay} onChange={setOverlay} />
        </>
      }
      canvas={
        <>
          <Button onClick={() => setOpen(true)}>Buka drawer</Button>
          <Drawer
            open={open}
            onClose={() => setOpen(false)}
            side={side}
            size={size}
            closeOnOverlayClick={overlay}
            title="Filter produk"
            description="Persempit hasil pencarian."
            footer={
              <>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Reset
                </Button>
                <Button onClick={() => setOpen(false)}>Terapkan</Button>
              </>
            }
          >
            Pilih kategori, rentang harga, dan ketersediaan stok.
          </Drawer>
        </>
      }
      code={`<Drawer
  open={open}
  onClose={() => setOpen(false)}
  side="${side}"
  size="${size}"${overlay ? "" : "\n  closeOnOverlayClick={false}"}
  title="Filter produk"
  footer={<Button onClick={() => setOpen(false)}>Terapkan</Button>}
>
  Pilih kategori, rentang harga, dan ketersediaan stok.
</Drawer>`}
    />
  );
}

// ---------------------------------------------------------------- Popover
export function PopoverPage() {
  const [placement, setPlacement] = useState<"bottom-start" | "bottom" | "bottom-end" | "top-start" | "top" | "top-end">("bottom-start");
  return (
    <Page
      crumb="Overlay"
      title="Popover"
      desc="Panel kecil yang terbuka saat pemicu diklik, menampilkan konten interaktif. Tutup dengan klik di luar atau Esc."
      tab="popover"
      toolbar={<Select label="Placement" value={placement} options={["bottom-start", "bottom", "bottom-end", "top-start", "top", "top-end"] as const} onChange={setPlacement} />}
      canvas={
        <div style={{ padding: "4rem 6rem" }}>
          <Popover
            placement={placement}
            content={
              <div style={{ display: "grid", gap: 8 }}>
                <strong>Bagikan proyek</strong>
                <span style={{ opacity: 0.7 }}>Siapa pun dengan tautan bisa melihat.</span>
                <Button size="sm">Salin tautan</Button>
              </div>
            }
          >
            <Button variant="outline">Bagikan</Button>
          </Popover>
        </div>
      }
      code={`<Popover
  placement="${placement}"
  content={<ShareForm />}
>
  <Button variant="outline">Bagikan</Button>
</Popover>`}
    />
  );
}

// ---------------------------------------------------------------- DropdownMenu
export function DropdownMenuPage() {
  const [align, setAlign] = useState<"start" | "end">("start");
  const [last, setLast] = useState("—");
  return (
    <Page
      crumb="Overlay"
      title="Dropdown Menu"
      desc="Menu aksi dari sebuah tombol. Navigasi dengan panah atas/bawah, Home, End, Enter untuk memilih, dan Esc untuk menutup."
      tab="dropdown"
      toolbar={<Select label="Align" value={align} options={["start", "end"] as const} onChange={setAlign} />}
      canvas={
        <div style={{ display: "flex", alignItems: "center", gap: 16, minHeight: 200, width: "100%", justifyContent: align === "end" ? "flex-end" : "flex-start" }}>
          <DropdownMenu
            align={align}
            items={[
              { label: "Ubah nama", onSelect: () => setLast("Ubah nama") },
              { label: "Duplikat", onSelect: () => setLast("Duplikat") },
              { label: "Arsipkan", disabled: true },
              { separator: true },
              { label: "Hapus", danger: true, onSelect: () => setLast("Hapus") },
            ]}
          >
            <Button variant="outline">Aksi</Button>
          </DropdownMenu>
          <span style={{ opacity: 0.7, fontSize: 13 }}>Dipilih: {last}</span>
        </div>
      }
      code={`<DropdownMenu
  align="${align}"
  items={[
    { label: "Ubah nama", onSelect: rename },
    { label: "Duplikat", onSelect: duplicate },
    { label: "Arsipkan", disabled: true },
    { separator: true },
    { label: "Hapus", danger: true, onSelect: remove },
  ]}
>
  <Button variant="outline">Aksi</Button>
</DropdownMenu>`}
    />
  );
}

// ---------------------------------------------------------------- Toast
function ToastDemo({ variant, duration }: { variant: "default" | "success" | "warning" | "danger"; duration: number }) {
  const { toast } = useToast();
  return (
    <Button
      onClick={() =>
        toast({
          variant,
          duration,
          title: "Perubahan tersimpan",
          description: "Pengaturan profil kamu sudah diperbarui.",
        })
      }
    >
      Tampilkan toast
    </Button>
  );
}

export function ToastPage() {
  const [variant, setVariant] = useState<"default" | "success" | "warning" | "danger">("success");
  const [duration, setDuration] = useState(4000);
  const [position, setPosition] = useState<"top-right" | "top-left" | "bottom-right" | "bottom-left">("bottom-right");
  return (
    <ToastProvider position={position}>
      <Page
        crumb="Feedback"
        title="Toast"
        desc="Notifikasi singkat yang muncul sementara. Pasang ToastProvider sekali di root aplikasi, lalu panggil toast() dari hook useToast()."
        tab="toast"
        toolbar={
          <>
            <Select label="Variant" value={variant} options={["default", "success", "warning", "danger"] as const} onChange={setVariant} />
            <Select label="Position" value={position} options={["top-right", "top-left", "bottom-right", "bottom-left"] as const} onChange={setPosition} />
            <div className="tool-group">
              <label>duration (ms):</label>
              <input type="number" className="select-control" min={0} step={500} value={duration} onChange={(e) => setDuration(Number(e.target.value))} style={{ width: 88 }} />
            </div>
          </>
        }
        canvas={<ToastDemo variant={variant} duration={duration} />}
        code={`// root aplikasi
<ToastProvider position="${position}">
  <App />
</ToastProvider>

// di komponen mana pun
const { toast } = useToast();

toast({
  variant: "${variant}",
  title: "Perubahan tersimpan",
  description: "Pengaturan profil kamu sudah diperbarui.",${duration !== 4000 ? `\n  duration: ${duration},` : ""}
});`}
      />
    </ToastProvider>
  );
}

// ---------------------------------------------------------------- Combobox
const FRAMEWORKS = [
  { label: "React", value: "react" },
  { label: "Vue", value: "vue" },
  { label: "Svelte", value: "svelte" },
  { label: "Angular", value: "angular" },
  { label: "SolidJS", value: "solid" },
  { label: "Astro", value: "astro" },
  { label: "Qwik", value: "qwik", disabled: true },
  { label: "Next.js", value: "next" },
  { label: "Nuxt", value: "nuxt" },
];

export function ComboboxPage() {
  const [value, setValue] = useState("react");
  const [size, setSize] = useState<Size>("md");
  const [clearable, setClearable] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Form & Inputs"
      title="Combobox"
      desc="Select dengan pencarian: ketik untuk menyaring opsi, navigasi dengan panah, pilih dengan Enter. Mengikuti pola ARIA combobox."
      tab="combobox"
      toolbar={
        <>
          <Select label="Size" value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="isClearable" checked={clearable} onChange={setClearable} />
          <Check label="error" checked={hasError} onChange={setHasError} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 360, minHeight: 280 }}>
          <Combobox
            label="Framework"
            options={FRAMEWORKS}
            value={value}
            onValueChange={setValue}
            size={size}
            isClearable={clearable}
            disabled={disabled}
            error={hasError ? "Pilih salah satu framework" : undefined}
            helperText="Ketik untuk mencari"
            placeholder="Cari framework..."
          />
        </div>
      }
      code={`<Combobox
  label="Framework"
  options={options}
  value={value}
  onValueChange={setValue}
  size="${size}"${clearable ? "" : "\n  isClearable={false}"}${disabled ? "\n  disabled" : ""}${hasError ? '\n  error="Pilih salah satu framework"' : ""}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Skeleton
export function SkeletonPage() {
  const [animated, setAnimated] = useState(true);
  const [lines, setLines] = useState(3);
  return (
    <Page
      crumb="Feedback"
      title="Skeleton"
      desc="Placeholder abu-abu yang menjaga tata letak saat konten sedang dimuat. Disembunyikan dari screen reader (aria-hidden)."
      tab="skeleton"
      toolbar={
        <>
          <div className="tool-group">
            <label>lines:</label>
            <input type="number" className="select-control" min={1} max={8} value={lines} onChange={(e) => setLines(Math.max(1, Number(e.target.value)))} style={{ width: 64 }} />
          </div>
          <Check label="animated" checked={animated} onChange={setAnimated} />
        </>
      }
      canvas={
        <div style={{ display: "flex", gap: 16, width: "100%", maxWidth: 420 }}>
          <Skeleton shape="circle" width={48} animated={animated} />
          <div style={{ flex: 1, display: "grid", gap: 12 }}>
            <Skeleton shape="text" width="40%" animated={animated} />
            <Skeleton shape="text" lines={lines} animated={animated} />
            <Skeleton shape="rect" height={96} animated={animated} />
          </div>
        </div>
      }
      code={`<Skeleton shape="circle" width={48}${animated ? "" : " animated={false}"} />
<Skeleton shape="text" width="40%"${animated ? "" : " animated={false}"} />
<Skeleton shape="text" lines={${lines}}${animated ? "" : " animated={false}"} />
<Skeleton shape="rect" height={96}${animated ? "" : " animated={false}"} />`}
    />
  );
}
