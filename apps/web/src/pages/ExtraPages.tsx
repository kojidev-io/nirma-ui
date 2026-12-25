import { Check as ToolCheck, Num, Pick, Range } from "../components/Controls";
import { useState, type ReactNode } from "react";
import {
  Alert,
  Button,
  Modal,
  Progress,
  Spinner,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
} from "@kojidev-io/nirma-ui";
import { CodeEditor } from "../components/CodeEditor";
import { PropsTable } from "../components/PropsTable";
import { useT } from "../i18n";

type Size = "sm" | "md" | "lg";

export function Page({
  crumb,
  title,
  desc,
  tab,
  toolbar,
  canvas,
  code,
  extra,
}: {
  crumb: string;
  title: string;
  desc: string;
  tab: string;
  toolbar?: ReactNode;
  canvas: ReactNode;
  code: string;
  extra?: ReactNode;
}) {
  const t = useT();
  return (
    <div>
      <div className="breadcrumb">{t("Components /")}{" "}{t(crumb)} / {title}</div>
      <header className="page-header">
        <h1 className="page-title">{title}</h1>
        <p className="page-desc">{desc}</p>
      </header>

      <div className="section-block">
        <h2 className="section-heading">{t("Interactive Playground")}</h2>
        <div className="preview-box">
          {toolbar && <div className="playground-toolbar">{toolbar}</div>}
          <div className="preview-canvas" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
            {canvas}
          </div>
          <CodeEditor code={code} language="tsx" />
        </div>
      </div>

      {extra}
      <PropsTable tab={tab} />
    </div>
  );
}

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="tool-group">
      <label>{label}:</label>
      <Pick className="select-control" value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </Pick>
    </div>
  );
}

export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <ToolCheck checked={checked} onChange={(e) => onChange(e.target.checked)} label={label} />
  );
}

// ---------------------------------------------------------------- Spinner
export function SpinnerPage() {
  const t = useT();
  const [size, setSize] = useState<Size>("md");
  return (
    <Page
      crumb={t("Feedback")}
      title="Spinner"
      desc={t("Indikator memuat untuk aksi atau area yang sedang menunggu data.")}
      tab="spinner"
      toolbar={<Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />}
      canvas={<Spinner size={size} />}
      code={`<Spinner size="${size}" label="Memuat data" />`}
    />
  );
}

// ---------------------------------------------------------------- Progress
export function ProgressPage() {
  const t = useT();
  const [value, setValue] = useState(60);
  const [size, setSize] = useState<Size>("md");
  const [variant, setVariant] = useState<"primary" | "success" | "warning" | "danger">("primary");
  const [indeterminate, setIndeterminate] = useState(false);
  const [showValue, setShowValue] = useState(true);
  return (
    <Page
      crumb={t("Feedback")}
      title="Progress"
      desc={t("Bar kemajuan untuk proses berdurasi, dengan mode indeterminate saat durasi tidak diketahui.")}
      tab="progress"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Select label={t("Variant")} value={variant} options={["primary", "success", "warning", "danger"] as const} onChange={setVariant} />
          <div className="tool-group">
            <label>{t("Value:")}</label>
            <Range aria-label={t("Value:")}  min={0} max={100} value={value} disabled={indeterminate} onChange={(e) => setValue(Number(e.target.value))} />
          </div>
          <Check label="indeterminate" checked={indeterminate} onChange={setIndeterminate} />
          <Check label="showValue" checked={showValue} onChange={setShowValue} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 420 }}>
          <Progress
            label={t("Mengunggah berkas")}
            value={indeterminate ? undefined : value}
            size={size}
            variant={variant}
            showValue={showValue}
          />
        </div>
      }
      code={`<Progress
  label="Mengunggah berkas"${indeterminate ? "" : `\n  value={${value}}`}
  size="${size}"
  variant="${variant}"${showValue ? "\n  showValue" : ""}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Alert
export function AlertPage() {
  const t = useT();
  const [variant, setVariant] = useState<"info" | "success" | "warning" | "danger">("info");
  const [withTitle, setWithTitle] = useState(true);
  const [closable, setClosable] = useState(true);
  const [icon, setIcon] = useState(true);
  const [closed, setClosed] = useState(false);
  return (
    <Page
      crumb={t("Feedback")}
      title="Alert"
      desc={t("Pesan kontekstual untuk informasi, keberhasilan, peringatan, atau error yang tetap tampil di halaman.")}
      tab="alert"
      toolbar={
        <>
          <Select label={t("Variant")} value={variant} options={["info", "success", "warning", "danger"] as const} onChange={setVariant} />
          <Check label="title" checked={withTitle} onChange={setWithTitle} />
          <Check label="icon" checked={icon} onChange={setIcon} />
          <Check label="onClose" checked={closable} onChange={(v) => { setClosable(v); setClosed(false); }} />
        </>
      }
      canvas={
        closed ? (
          <Button variant="secondary" size="sm" onClick={() => setClosed(false)}>
            {t("Tampilkan lagi")}</Button>
        ) : (
          <div style={{ width: "100%", maxWidth: 520 }}>
            <Alert
              variant={variant}
              title={withTitle ? t("Perubahan tersimpan") : undefined}
              icon={icon ? undefined : false}
              onClose={closable ? () => setClosed(true) : undefined}
            >
              {t("Pengaturan profil kamu sudah diperbarui dan berlaku di semua perangkat.")}</Alert>
          </div>
        )
      }
      code={`<Alert
  variant="${variant}"${withTitle ? '\n  title="Perubahan tersimpan"' : ""}${icon ? "" : "\n  icon={false}"}${closable ? "\n  onClose={() => setOpen(false)}" : ""}
>
  Pengaturan profil kamu sudah diperbarui dan berlaku di semua perangkat.
</Alert>`}
    />
  );
}

// ---------------------------------------------------------------- Tabs
export function TabsPage() {
  const t = useT();
  const [variant, setVariant] = useState<"underline" | "pill">("underline");
  return (
    <Page
      crumb={t("Navigation")}
      title="Tabs"
      desc={t("Pindah antar panel konten dalam satu halaman. Mendukung navigasi keyboard (panah kiri/kanan, Home, End).")}
      tab="tabs"
      toolbar={<Select label={t("Variant")} value={variant} options={["underline", "pill"] as const} onChange={setVariant} />}
      canvas={
        <div style={{ width: "100%" }}>
          <Tabs defaultValue="akun" variant={variant}>
            <TabsList aria-label={t("Pengaturan")}>
              <TabsTrigger value="akun">{t("Akun")}</TabsTrigger>
              <TabsTrigger value="keamanan">{t("Keamanan")}</TabsTrigger>
              <TabsTrigger value="notifikasi">{t("Notifikasi")}</TabsTrigger>
              <TabsTrigger value="tagihan" disabled>
                {t("Tagihan")}</TabsTrigger>
            </TabsList>
            <TabsContent value="akun">{t("Kelola nama, email, dan foto profil kamu.")}</TabsContent>
            <TabsContent value="keamanan">{t("Atur kata sandi dan verifikasi dua langkah.")}</TabsContent>
            <TabsContent value="notifikasi">{t("Pilih notifikasi apa yang ingin kamu terima.")}</TabsContent>
          </Tabs>
        </div>
      }
      code={`<Tabs defaultValue="akun" variant="${variant}">
  <TabsList aria-label="Pengaturan">
    <TabsTrigger value="akun">Akun</TabsTrigger>
    <TabsTrigger value="keamanan">Keamanan</TabsTrigger>
    <TabsTrigger value="tagihan" disabled>Tagihan</TabsTrigger>
  </TabsList>
  <TabsContent value="akun">...</TabsContent>
  <TabsContent value="keamanan">...</TabsContent>
</Tabs>`}
    />
  );
}

// ---------------------------------------------------------------- Modal
export function ModalPage() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<Size>("md");
  const [overlay, setOverlay] = useState(true);
  const [esc, setEsc] = useState(true);
  const [closeBtn, setCloseBtn] = useState(true);
  return (
    <Page
      crumb={t("Overlay")}
      title="Modal"
      desc={t("Dialog modal dengan focus trap, kunci scroll halaman, dan pengembalian fokus ke pemicu saat ditutup.")}
      tab="modal"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="closeOnOverlayClick" checked={overlay} onChange={setOverlay} />
          <Check label="closeOnEsc" checked={esc} onChange={setEsc} />
          <Check label="showCloseButton" checked={closeBtn} onChange={setCloseBtn} />
        </>
      }
      canvas={
        <>
          <Button onClick={() => setOpen(true)}>{t("Buka modal")}</Button>
          <Modal
            open={open}
            onClose={() => setOpen(false)}
            title={t("Hapus proyek?")}
            description={t("Tindakan ini tidak bisa dibatalkan.")}
            size={size}
            closeOnOverlayClick={overlay}
            closeOnEsc={esc}
            showCloseButton={closeBtn}
            footer={
              <>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  {t("Batal")}</Button>
                <Button onClick={() => setOpen(false)}>{t("Hapus")}</Button>
              </>
            }
          >
            {t("Semua berkas dan riwayat versi di dalam proyek ini akan dihapus permanen.")}</Modal>
        </>
      }
      code={`const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Buka modal</Button>

<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Hapus proyek?"
  description="Tindakan ini tidak bisa dibatalkan."
  size="${size}"${overlay ? "" : "\n  closeOnOverlayClick={false}"}${esc ? "" : "\n  closeOnEsc={false}"}${closeBtn ? "" : "\n  showCloseButton={false}"}
  footer={
    <>
      <Button variant="outline" onClick={() => setOpen(false)}>Batal</Button>
      <Button onClick={() => setOpen(false)}>Hapus</Button>
    </>
  }
>
  Semua berkas dan riwayat versi di dalam proyek ini akan dihapus permanen.
</Modal>`}
    />
  );
}

// ---------------------------------------------------------------- Tooltip
export function TooltipPage() {
  const t = useT();
  const [placement, setPlacement] = useState<"top" | "bottom" | "left" | "right">("top");
  const [delay, setDelay] = useState(150);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb={t("Overlay")}
      title="Tooltip"
      desc={t("Petunjuk singkat saat elemen di-hover atau difokus lewat keyboard. Esc menutup tooltip.")}
      tab="tooltip"
      toolbar={
        <>
          <Select label={t("Placement")} value={placement} options={["top", "bottom", "left", "right"] as const} onChange={setPlacement} />
          <div className="tool-group">
            <label>{t("Delay (ms):")}</label>
            <Num aria-label={t("Delay (ms):")} 
              className="select-control"
              min={0}
              step={50}
              value={delay}
              onChange={(e) => setDelay(Number(e.target.value))}
              style={{ width: "80px" }}
            />
          </div>
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ padding: "2rem 4rem" }}>
          <Tooltip content={t("Simpan perubahan")} placement={placement} delay={delay} disabled={disabled}>
            <Button variant="outline">{t("Simpan")}</Button>
          </Tooltip>
        </div>
      }
      code={`<Tooltip content="Simpan perubahan" placement="${placement}"${delay !== 150 ? ` delay={${delay}}` : ""}${disabled ? " disabled" : ""}>
  <Button variant="outline">Simpan</Button>
</Tooltip>`}
    />
  );
}
