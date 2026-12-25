import { Num } from "../components/Controls";
import { useState } from "react";
import {
  Breadcrumb,
  Button,
  Combobox,
  Drawer,
  DropdownMenu,
  type DropdownMenuItem,
  Pagination,
  Popover,
  Separator,
  Skeleton,
  Slider,
  ToastProvider,
  useToast,
} from "@kojidev-io/nirma-ui";
import { Check, Page, Select } from "./ExtraPages";
import { useT } from "../i18n";

type Size = "sm" | "md" | "lg";

// ---------------------------------------------------------------- Separator
export function SeparatorPage() {
  const t = useT();
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [label, setLabel] = useState(true);
  return (
    <Page
      crumb={t("Layout")}
      title="Separator"
      desc={t("Garis pemisah tipis antar bagian konten, horizontal atau vertikal, dengan label opsional.")}
      tab="separator"
      toolbar={
        <>
          <Select label={t("Orientation")} value={orientation} options={["horizontal", "vertical"] as const} onChange={setOrientation} />
          <Check label="label" checked={label} onChange={setLabel} />
        </>
      }
      canvas={
        orientation === "horizontal" ? (
          <div style={{ width: "100%", maxWidth: 420 }}>
            <p style={{ margin: "0 0 12px" }}>{t("Masuk dengan email")}</p>
            <Separator label={label ? t("atau") : undefined} />
            <p style={{ margin: "12px 0 0" }}>{t("Lanjutkan dengan akun Google")}</p>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 16, height: 32 }}>
            <span>{t("Beranda")}</span>
            <Separator orientation="vertical" />
            <span>{t("Produk")}</span>
            <Separator orientation="vertical" />
            <span>{t("Kontak")}</span>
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
  const t = useT();
  const [separator, setSeparator] = useState("/");
  return (
    <Page
      crumb={t("Navigation")}
      title="Breadcrumb"
      desc={t("Jejak navigasi hierarkis. Item terakhir otomatis menjadi halaman saat ini (aria-current).")}
      tab="breadcrumb"
      toolbar={<Select label={t("Separator")} value={separator} options={["/", "›", "→", "•"] as const} onChange={setSeparator} />}
      canvas={
        <Breadcrumb
          separator={separator}
          items={[
            { label: t("Beranda"), href: "#" },
            { label: t("Komponen"), href: "#" },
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
  const t = useT();
  const [page, setPage] = useState(5);
  const [total, setTotal] = useState(20);
  const [sibling, setSibling] = useState(1);
  const [size, setSize] = useState<Size>("md");
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb={t("Navigation")}
      title="Pagination"
      desc={t("Navigasi antar halaman dengan elipsis otomatis untuk jumlah halaman yang besar.")}
      tab="pagination"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <div className="tool-group">
            <label>totalPages:</label>
            <Num aria-label="totalPages"  className="select-control" min={1} max={200} value={total} onChange={(e) => setTotal(Math.max(1, Number(e.target.value)))} style={{ width: 80 }} />
          </div>
          <div className="tool-group">
            <label>siblingCount:</label>
            <Num aria-label="siblingCount"  className="select-control" min={0} max={3} value={sibling} onChange={(e) => setSibling(Math.max(0, Number(e.target.value)))} style={{ width: 64 }} />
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
  const t = useT();
  const [value, setValue] = useState(40);
  const [size, setSize] = useState<Size>("md");
  const [step, setStep] = useState(1);
  const [showValue, setShowValue] = useState(true);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Forms & Inputs"
      title="Slider"
      desc={t("Pemilih nilai numerik dalam rentang. Dibangun di atas input range native sehingga keyboard dan screen reader bekerja bawaan.")}
      tab="slider"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <div className="tool-group">
            <label>step:</label>
            <Num aria-label="step"  className="select-control" min={1} max={50} value={step} onChange={(e) => setStep(Math.max(1, Number(e.target.value)))} style={{ width: 64 }} />
          </div>
          <Check label="showValue" checked={showValue} onChange={setShowValue} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Slider label={t("Volume")} value={value} onValueChange={setValue} step={step} size={size} showValue={showValue} disabled={disabled} />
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
  const t = useT();
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right" | "top" | "bottom">("right");
  const [size, setSize] = useState<Size>("md");
  const [overlay, setOverlay] = useState(true);
  return (
    <Page
      crumb={t("Overlay")}
      title="Drawer"
      desc={t("Panel yang meluncur dari tepi layar, untuk detail, filter, atau formulir tanpa meninggalkan halaman. Berbagi perilaku fokus dengan Modal.")}
      tab="drawer"
      toolbar={
        <>
          <Select label={t("Side")} value={side} options={["left", "right", "top", "bottom"] as const} onChange={setSide} />
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="closeOnOverlayClick" checked={overlay} onChange={setOverlay} />
        </>
      }
      canvas={
        <>
          <Button onClick={() => setOpen(true)}>{t("Buka drawer")}</Button>
          <Drawer
            open={open}
            onClose={() => setOpen(false)}
            side={side}
            size={size}
            closeOnOverlayClick={overlay}
            title={t("Filter produk")}
            description={t("Persempit hasil pencarian.")}
            footer={
              <>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  {t("Reset")}</Button>
                <Button onClick={() => setOpen(false)}>{t("Terapkan")}</Button>
              </>
            }
          >
            {t("Pilih kategori, rentang harga, dan ketersediaan stok.")}</Drawer>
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
  const t = useT();
  const [placement, setPlacement] = useState<"bottom-start" | "bottom" | "bottom-end" | "top-start" | "top" | "top-end">("bottom-start");
  return (
    <Page
      crumb={t("Overlay")}
      title="Popover"
      desc={t("Panel kecil yang terbuka saat pemicu diklik, menampilkan konten interaktif. Tutup dengan klik di luar atau Esc.")}
      tab="popover"
      toolbar={<Select label={t("Placement")} value={placement} options={["bottom-start", "bottom", "bottom-end", "top-start", "top", "top-end"] as const} onChange={setPlacement} />}
      canvas={
        <div style={{ padding: "4rem 6rem" }}>
          <Popover
            placement={placement}
            content={
              <div style={{ display: "grid", gap: 8 }}>
                <strong>{t("Bagikan proyek")}</strong>
                <span style={{ opacity: 0.7 }}>{t("Siapa pun dengan tautan bisa melihat.")}</span>
                <Button size="sm">{t("Salin tautan")}</Button>
              </div>
            }
          >
            <Button variant="outline">{t("Bagikan")}</Button>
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
  const t = useT();
  const [align, setAlign] = useState<"start" | "end">("start");
  const [last, setLast] = useState("—");
  const [nested, setNested] = useState(true);
  const pick = (label: string) => () => setLast(label);
  const items: DropdownMenuItem[] = nested
    ? [
        { label: t("Ubah nama"), onSelect: pick(t("Ubah nama")) },
        {
          label: t("Bagikan"),
          children: [
            { label: t("Email"), onSelect: pick(t("Email")) },
            { label: t("Salin tautan"), onSelect: pick(t("Salin tautan")) },
            {
              label: t("Lainnya"),
              children: [
                { label: "Slack", onSelect: pick("Slack") },
                { label: "Teams", onSelect: pick("Teams") },
              ],
            },
          ],
        },
        { label: t("Pindahkan ke"), children: [{ label: t("Proyek"), onSelect: pick(t("Proyek")) }, { label: t("Arsip"), onSelect: pick(t("Arsip")) }] },
        { separator: true },
        { label: t("Hapus"), danger: true, onSelect: pick(t("Hapus")) },
      ]
    : [
        { label: t("Ubah nama"), onSelect: pick(t("Ubah nama")) },
        { label: t("Duplikat"), onSelect: pick(t("Duplikat")) },
        { label: t("Arsipkan"), disabled: true },
        { separator: true },
        { label: t("Hapus"), danger: true, onSelect: pick(t("Hapus")) },
      ];
  return (
    <Page
      crumb={t("Overlay")}
      title="Dropdown Menu"
      desc={t("Menu aksi dari sebuah tombol, mendukung submenu bertingkat. Navigasi dengan panah, Enter untuk memilih, panah kanan/kiri untuk submenu, dan Esc untuk menutup.")}
      tab="dropdown"
      toolbar={
        <>
          <Select label={t("Align")} value={align} options={["start", "end"] as const} onChange={setAlign} />
          <Check label={t("submenu (bertingkat)")} checked={nested} onChange={setNested} />
        </>
      }
      canvas={
        <div style={{ display: "flex", alignItems: "center", gap: 16, minHeight: 200, width: "100%", justifyContent: align === "end" ? "flex-end" : "flex-start" }}>
          <DropdownMenu
            align={align}
            items={items}
          >
            <Button variant="outline">{t("Aksi")}</Button>
          </DropdownMenu>
          <span style={{ opacity: 0.7, fontSize: 13 }}>{t("Dipilih:")}{" "}{last}</span>
        </div>
      }
      code={`<DropdownMenu
  align="${align}"
  items={[${nested ? `
    { label: "Ubah nama", onSelect: rename },
    {
      label: "Bagikan",
      children: [
        { label: "Email", onSelect: shareEmail },
        { label: "Salin tautan", onSelect: copyLink },
        { label: "Lainnya", children: [{ label: "Slack", onSelect: shareSlack }] },
      ],
    },
    { label: "Pindahkan ke", children: [{ label: "Proyek" }, { label: "Arsip" }] },` : `
    { label: "Ubah nama", onSelect: rename },
    { label: "Duplikat", onSelect: duplicate },
    { label: "Arsipkan", disabled: true },`}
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
  const t = useT();
  const { toast } = useToast();
  return (
    <Button
      onClick={() =>
        toast({
          variant,
          duration,
          title: t("Perubahan tersimpan"),
          description: t("Pengaturan profil kamu sudah diperbarui."),
        })
      }
    >
      {t("Tampilkan toast")}</Button>
  );
}

export function ToastPage() {
  const t = useT();
  const [variant, setVariant] = useState<"default" | "success" | "warning" | "danger">("success");
  const [duration, setDuration] = useState(4000);
  const [position, setPosition] = useState<"top-right" | "top-left" | "bottom-right" | "bottom-left">("bottom-right");
  return (
    <ToastProvider position={position}>
      <Page
        crumb={t("Feedback")}
        title="Toast"
        desc={t("Notifikasi singkat yang muncul sementara. Pasang ToastProvider sekali di root aplikasi, lalu panggil toast() dari hook useToast().")}
        tab="toast"
        toolbar={
          <>
            <Select label={t("Variant")} value={variant} options={["default", "success", "warning", "danger"] as const} onChange={setVariant} />
            <Select label={t("Position")} value={position} options={["top-right", "top-left", "bottom-right", "bottom-left"] as const} onChange={setPosition} />
            <div className="tool-group">
              <label>{t("duration (ms):")}</label>
              <Num aria-label={t("duration (ms):")}  className="select-control" min={0} step={500} value={duration} onChange={(e) => setDuration(Number(e.target.value))} style={{ width: 88 }} />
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
  const t = useT();
  const [value, setValue] = useState("react");
  const [values, setValues] = useState<string[]>(["react", "vue"]);
  const [multiple, setMultiple] = useState(false);
  const [searchable, setSearchable] = useState(true);
  const [size, setSize] = useState<Size>("md");
  const [clearable, setClearable] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Forms & Inputs"
      title="Combobox"
      desc={t("Select kustom dengan pencarian, banyak pilihan (chip), atau tanpa pencarian. Navigasi dengan panah, pilih dengan Enter. Mengikuti pola ARIA combobox.")}
      tab="combobox"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="multiple" checked={multiple} onChange={setMultiple} />
          <Check label="searchable" checked={searchable} onChange={setSearchable} />
          <Check label="isClearable" checked={clearable} onChange={setClearable} />
          <Check label="error" checked={hasError} onChange={setHasError} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 360, minHeight: 320 }}>
          <Combobox
            label={t("Framework")}
            options={FRAMEWORKS}
            {...(multiple ? { multiple: true as const, values, onValuesChange: setValues } : { value, onValueChange: setValue })}
            searchable={searchable}
            size={size}
            isClearable={clearable}
            disabled={disabled}
            error={hasError ? t("Pilih salah satu framework") : undefined}
            helperText={multiple ? t("Pilih beberapa framework") : searchable ? t("Ketik untuk mencari") : t("Klik untuk memilih")}
            placeholder={t("Cari framework...")}
          />
        </div>
      }
      code={`<Combobox
  label="Framework"
  options={options}
${multiple ? "  multiple\n  values={values}\n  onValuesChange={setValues}" : "  value={value}\n  onValueChange={setValue}"}
  size="${size}"${searchable ? "" : "\n  searchable={false}"}${clearable ? "" : "\n  isClearable={false}"}${disabled ? "\n  disabled" : ""}${hasError ? '\n  error="Pilih salah satu framework"' : ""}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Skeleton
export function SkeletonPage() {
  const t = useT();
  const [animated, setAnimated] = useState(true);
  const [lines, setLines] = useState(3);
  return (
    <Page
      crumb={t("Feedback")}
      title="Skeleton"
      desc={t("Placeholder abu-abu yang menjaga tata letak saat konten sedang dimuat. Disembunyikan dari screen reader (aria-hidden).")}
      tab="skeleton"
      toolbar={
        <>
          <div className="tool-group">
            <label>{t("lines:")}</label>
            <Num aria-label={t("lines:")}  className="select-control" min={1} max={8} value={lines} onChange={(e) => setLines(Math.max(1, Number(e.target.value)))} style={{ width: 64 }} />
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
