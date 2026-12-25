import { Num } from "../components/Controls";
import { useState } from "react";
import {
  Button,
  EmptyState,
  FileUpload,
  NumberInput,
  OTPInput,
  Rating,
  SegmentedControl,
  Stepper,
  TagInput,
} from "@kojidev-io/nirma-ui";
import { Check, Page, Select } from "./ExtraPages";
import { useT } from "../i18n";

type Size = "sm" | "md" | "lg";

// ---------------------------------------------------------------- NumberInput
export function NumberInputPage() {
  const t = useT();
  const [value, setValue] = useState<number | null>(2);
  const [size, setSize] = useState<Size>("md");
  const [step, setStep] = useState(1);
  const [min, setMin] = useState(0);
  const [max, setMax] = useState(10);
  const [controls, setControls] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Forms & Inputs"
      title="Number Input"
      desc={t("Input angka dengan tombol − / +, batas min–max, dan langkah. Panah atas/bawah mengubah nilai, nilai dikoreksi saat fokus hilang.")}
      tab="numberinput"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <div className="tool-group">
            <label>min:</label>
            <Num aria-label="min"  className="select-control" value={min} onChange={(e) => setMin(Number(e.target.value))} style={{ width: 64 }} />
          </div>
          <div className="tool-group">
            <label>max:</label>
            <Num aria-label="max"  className="select-control" value={max} onChange={(e) => setMax(Number(e.target.value))} style={{ width: 64 }} />
          </div>
          <div className="tool-group">
            <label>step:</label>
            <Num aria-label="step"  className="select-control" min={0.1} step={0.1} value={step} onChange={(e) => setStep(Math.max(0.1, Number(e.target.value)))} style={{ width: 64 }} />
          </div>
          <Check label="showControls" checked={controls} onChange={setControls} />
          <Check label="error" checked={hasError} onChange={setHasError} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 240 }}>
          <NumberInput
            label={t("Jumlah")}
            value={value}
            onValueChange={setValue}
            min={min}
            max={max}
            step={step}
            size={size}
            showControls={controls}
            disabled={disabled}
            error={hasError ? t("Jumlah tidak valid") : undefined}
            helperText={t("Antara {min} dan {max}", { min, max })}
          />
        </div>
      }
      code={`<NumberInput
  label="Jumlah"
  value={value}
  onValueChange={setValue}
  min={${min}}
  max={${max}}${step !== 1 ? `\n  step={${step}}` : ""}
  size="${size}"${controls ? "" : "\n  showControls={false}"}${disabled ? "\n  disabled" : ""}${hasError ? '\n  error="Jumlah tidak valid"' : ""}
/>`}
    />
  );
}

// ---------------------------------------------------------------- OTPInput
export function OTPInputPage() {
  const t = useT();
  const [value, setValue] = useState("");
  const [length, setLength] = useState(6);
  const [type, setType] = useState<"numeric" | "alphanumeric">("numeric");
  const [size, setSize] = useState<Size>("md");
  const [mask, setMask] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [done, setDone] = useState("");
  return (
    <Page
      crumb="Forms & Inputs"
      title="OTP Input"
      desc={t("Kotak kode verifikasi satu karakter per kotak. Mendukung tempel (paste), Backspace, dan panah kiri/kanan.")}
      tab="otpinput"
      toolbar={
        <>
          <Select label={t("Type")} value={type} options={["numeric", "alphanumeric"] as const} onChange={(v) => { setType(v); setValue(""); }} />
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <div className="tool-group">
            <label>length:</label>
            <Num aria-label="length"  className="select-control" min={3} max={8} value={length} onChange={(e) => { setLength(Math.min(8, Math.max(3, Number(e.target.value)))); setValue(""); }} style={{ width: 64 }} />
          </div>
          <Check label="mask" checked={mask} onChange={setMask} />
          <Check label="error" checked={hasError} onChange={setHasError} />
        </>
      }
      canvas={
        <div>
          <OTPInput
            label={t("Kode verifikasi")}
            length={length}
            type={type}
            size={size}
            mask={mask}
            value={value}
            onValueChange={(v) => { setValue(v); setDone(""); }}
            onComplete={setDone}
            error={hasError ? t("Kode tidak cocok") : undefined}
            helperText={t("Kami mengirim kode ke email kamu")}
          />
          <p style={{ marginTop: 12, fontSize: 13, opacity: 0.7 }}>{done ? t("Kode lengkap: {code}", { code: done }) : t("Terisi: {filled}/{total}", { filled: value.length, total: length })}</p>
        </div>
      }
      code={`<OTPInput
  label="Kode verifikasi"
  length={${length}}
  type="${type}"
  size="${size}"${mask ? "\n  mask" : ""}${hasError ? '\n  error="Kode tidak cocok"' : ""}
  value={value}
  onValueChange={setValue}
  onComplete={(code) => verify(code)}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Rating
export function RatingPage() {
  const t = useT();
  const [value, setValue] = useState(3);
  const [max, setMax] = useState(5);
  const [size, setSize] = useState<Size>("md");
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [allowClear, setAllowClear] = useState(true);
  return (
    <Page
      crumb="Forms & Inputs"
      title="Rating"
      desc={t("Penilaian bintang yang bisa dipakai sebagai input atau tampilan saja. Mendukung keyboard (panah, Home, End).")}
      tab="rating"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <div className="tool-group">
            <label>max:</label>
            <Num aria-label="max"  className="select-control" min={1} max={10} value={max} onChange={(e) => setMax(Math.min(10, Math.max(1, Number(e.target.value))))} style={{ width: 64 }} />
          </div>
          <Check label="readOnly" checked={readOnly} onChange={setReadOnly} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
          <Check label="allowClear" checked={allowClear} onChange={setAllowClear} />
        </>
      }
      canvas={
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Rating value={Math.min(value, max)} onValueChange={setValue} max={max} size={size} readOnly={readOnly} disabled={disabled} allowClear={allowClear} aria-label={t("Nilai produk")} />
          <span style={{ fontSize: 13, opacity: 0.7 }}>{Math.min(value, max)} / {max}</span>
        </div>
      }
      code={`<Rating
  value={value}
  onValueChange={setValue}
  max={${max}}
  size="${size}"${readOnly ? "\n  readOnly" : ""}${disabled ? "\n  disabled" : ""}${allowClear ? "" : "\n  allowClear={false}"}
  aria-label="Nilai produk"
/>`}
    />
  );
}

// ---------------------------------------------------------------- SegmentedControl
export function SegmentedControlPage() {
  const t = useT();
  const [value, setValue] = useState("bulanan");
  const [size, setSize] = useState<Size>("md");
  const [fullWidth, setFullWidth] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Forms & Inputs"
      title="Segmented Control"
      desc={t("Pilihan tunggal berbentuk segmen berdampingan, cocok untuk beralih tampilan atau periode. Panah kiri/kanan berpindah segmen.")}
      tab="segmented"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="fullWidth" checked={fullWidth} onChange={setFullWidth} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 420 }}>
          <SegmentedControl
            aria-label={t("Periode tagihan")}
            value={value}
            onValueChange={setValue}
            size={size}
            fullWidth={fullWidth}
            disabled={disabled}
            options={[
              { label: t("Harian"), value: "harian" },
              { label: t("Mingguan"), value: "mingguan" },
              { label: t("Bulanan"), value: "bulanan" },
              { label: t("Tahunan"), value: "tahunan", disabled: true },
            ]}
          />
        </div>
      }
      code={`<SegmentedControl
  aria-label="Periode tagihan"
  value={value}
  onValueChange={setValue}
  size="${size}"${fullWidth ? "\n  fullWidth" : ""}${disabled ? "\n  disabled" : ""}
  options={[
    { label: "Harian", value: "harian" },
    { label: "Mingguan", value: "mingguan" },
    { label: "Bulanan", value: "bulanan" },
    { label: "Tahunan", value: "tahunan", disabled: true },
  ]}
/>`}
    />
  );
}

// ---------------------------------------------------------------- TagInput
export function TagInputPage() {
  const t = useT();
  const [tags, setTags] = useState(["react", "typescript"]);
  const [size, setSize] = useState<Size>("md");
  const [maxTags, setMaxTags] = useState(5);
  const [noDup, setNoDup] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Forms & Inputs"
      title="Tag Input"
      desc={t("Field untuk beberapa nilai teks. Enter atau koma menambah tag, Backspace pada input kosong menghapus tag terakhir.")}
      tab="taginput"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <div className="tool-group">
            <label>maxTags:</label>
            <Num aria-label="maxTags"  className="select-control" min={1} max={12} value={maxTags} onChange={(e) => setMaxTags(Math.max(1, Number(e.target.value)))} style={{ width: 64 }} />
          </div>
          <Check label={t("tanpa duplikat")} checked={noDup} onChange={setNoDup} />
          <Check label="error" checked={hasError} onChange={setHasError} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 420 }}>
          <TagInput
            label={t("Topik")}
            value={tags}
            onValueChange={setTags}
            size={size}
            maxTags={maxTags}
            allowDuplicates={!noDup}
            disabled={disabled}
            error={hasError ? t("Minimal satu topik") : undefined}
            helperText={t("Pisahkan dengan Enter atau koma")}
          />
        </div>
      }
      code={`<TagInput
  label="Topik"
  value={tags}
  onValueChange={setTags}
  size="${size}"
  maxTags={${maxTags}}${noDup ? "" : "\n  allowDuplicates"}${disabled ? "\n  disabled" : ""}${hasError ? '\n  error="Minimal satu topik"' : ""}
/>`}
    />
  );
}

// ---------------------------------------------------------------- FileUpload
export function FileUploadPage() {
  const t = useT();
  const [multiple, setMultiple] = useState(true);
  const [imagesOnly, setImagesOnly] = useState(false);
  const [limit, setLimit] = useState(true);
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb="Forms & Inputs"
      title="File Upload"
      desc={t("Area tarik-dan-lepas untuk memilih berkas, lengkap dengan validasi tipe, ukuran, dan jumlah. Bisa dioperasikan dengan keyboard.")}
      tab="fileupload"
      toolbar={
        <>
          <Check label="multiple" checked={multiple} onChange={setMultiple} />
          <Check label={t("accept gambar saja")} checked={imagesOnly} onChange={setImagesOnly} />
          <Check label="maxSize 1 MB" checked={limit} onChange={setLimit} />
          <Check label="disabled" checked={disabled} onChange={setDisabled} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 480 }}>
          <FileUpload
            key={`${multiple}-${imagesOnly}-${limit}`}
            label={t("Lampiran")}
            multiple={multiple}
            accept={imagesOnly ? "image/*" : undefined}
            maxSize={limit ? 1024 * 1024 : undefined}
            maxFiles={multiple ? 3 : undefined}
            disabled={disabled}
            description={`${imagesOnly ? t("Gambar") : t("Semua berkas")}${limit ? t(", maks. 1 MB") : ""}${multiple ? t(", hingga 3 berkas") : ""}`}
          />
        </div>
      }
      code={`<FileUpload
  label="Lampiran"${multiple ? "\n  multiple\n  maxFiles={3}" : ""}${imagesOnly ? '\n  accept="image/*"' : ""}${limit ? "\n  maxSize={1024 * 1024}" : ""}${disabled ? "\n  disabled" : ""}
  onFilesChange={(files) => setFiles(files)}
  onReject={(items) => console.warn(items)}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Stepper
const STEPS = [
  { title: "Akun", description: "Buat akun kamu" },
  { title: "Profil", description: "Lengkapi data diri" },
  { title: "Tinjau", description: "Periksa kembali" },
  { title: "Selesai" },
];

export function StepperPage() {
  const t = useT();
  const [current, setCurrent] = useState(1);
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [clickable, setClickable] = useState(true);
  return (
    <Page
      crumb={t("Navigation")}
      title="Stepper"
      desc={t("Indikator langkah untuk alur bertahap seperti pendaftaran atau checkout. Langkah selesai bisa diklik untuk kembali.")}
      tab="stepper"
      toolbar={
        <>
          <Select label={t("Orientation")} value={orientation} options={["horizontal", "vertical"] as const} onChange={setOrientation} />
          <Check label="onStepClick" checked={clickable} onChange={setClickable} />
        </>
      }
      canvas={
        <div style={{ width: "100%" }}>
          <Stepper steps={STEPS.map((st) => ({ ...st, title: t(st.title), description: "description" in st && st.description ? t(st.description) : undefined }))} currentStep={current} orientation={orientation} onStepClick={clickable ? setCurrent : undefined} />
          <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
            <Button variant="outline" size="sm" disabled={current === 0} onClick={() => setCurrent((c) => Math.max(0, c - 1))}>
              {t("Sebelumnya")}</Button>
            <Button size="sm" disabled={current === STEPS.length} onClick={() => setCurrent((c) => Math.min(STEPS.length, c + 1))}>
              {current >= STEPS.length - 1 ? t("Selesai") : t("Lanjut")}
            </Button>
          </div>
        </div>
      }
      code={`<Stepper
  currentStep={step}
  orientation="${orientation}"${clickable ? "\n  onStepClick={setStep}" : ""}
  steps={[
    { title: "Akun", description: "Buat akun kamu" },
    { title: "Profil", description: "Lengkapi data diri" },
    { title: "Tinjau", description: "Periksa kembali" },
    { title: "Selesai" },
  ]}
/>`}
    />
  );
}

// ---------------------------------------------------------------- EmptyState
export function EmptyStatePage() {
  const t = useT();
  const [size, setSize] = useState<Size>("md");
  const [withAction, setWithAction] = useState(true);
  const [withDesc, setWithDesc] = useState(true);
  const [withIcon, setWithIcon] = useState(true);
  return (
    <Page
      crumb={t("Data Display")}
      title="Empty State"
      desc={t("Tampilan saat belum ada data: jelaskan situasinya dan tawarkan langkah berikutnya.")}
      tab="emptystate"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="icon" checked={withIcon} onChange={setWithIcon} />
          <Check label="description" checked={withDesc} onChange={setWithDesc} />
          <Check label="action" checked={withAction} onChange={setWithAction} />
        </>
      }
      canvas={
        <div style={{ width: "100%" }}>
          <EmptyState
            size={size}
            icon={withIcon ? undefined : false}
            title={t("Belum ada proyek")}
            description={withDesc ? t("Buat proyek pertama kamu untuk mulai mengelola berkas dan anggota tim.") : undefined}
            action={withAction ? <Button size="sm">{t("Buat proyek")}</Button> : undefined}
          />
        </div>
      }
      code={`<EmptyState
  size="${size}"${withIcon ? "" : "\n  icon={false}"}
  title="Belum ada proyek"${withDesc ? '\n  description="Buat proyek pertama kamu untuk mulai mengelola berkas dan anggota tim."' : ""}${withAction ? "\n  action={<Button size=\"sm\">Buat proyek</Button>}" : ""}
/>`}
    />
  );
}
