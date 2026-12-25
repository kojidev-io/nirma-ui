import { Pick } from "./Controls";
import { useState } from "react";
import {
  Button,
  Checkbox,
  Input,
  Radio,
  RadioGroup,
  Select,
  Switch,
  Textarea,
} from "@kojidev-io/nirma-ui";
import { useT, type TFunction } from "../i18n";

type Mode = "controlled" | "uncontrolled";

interface FormState {
  name: string;
  email: string;
  region: string;
  plan: string;
  bio: string;
  newsletter: boolean;
  terms: boolean;
}

const INITIAL: FormState = {
  name: "",
  email: "",
  region: "",
  plan: "pro",
  bio: "",
  newsletter: true,
  terms: false,
};

const REGIONS = [
  { label: "Indonesia (Jakarta)", value: "id" },
  { label: "Singapore", value: "sg" },
  { label: "Japan (Tokyo)", value: "jp" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: FormState, t: TFunction) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!v.name.trim()) errors.name = t("Nama wajib diisi.");
  if (!EMAIL_RE.test(v.email)) errors.email = t("Format email tidak valid.");
  if (!v.region) errors.region = t("Pilih wilayah server.");
  if (!v.terms) errors.terms = t("Anda harus menyetujui syarat penggunaan.");
  return errors;
}

export function FormDemo() {
  const t = useT();
  const [mode, setMode] = useState<Mode>("controlled");
  const [values, setValues] = useState<FormState>(INITIAL);
  const [touched, setTouched] = useState(false);
  const [result, setResult] = useState<string>("");
  const [resetKey, setResetKey] = useState(0);

  const errors = touched ? validate(values, t) : {};
  const set = <K extends keyof FormState>(key: K, v: FormState[K]) =>
    setValues((prev) => ({ ...prev, [key]: v }));

  const switchMode = (next: Mode) => {
    setMode(next);
    setResult("");
    setTouched(false);
    setValues(INITIAL);
    setResetKey((k) => k + 1);
  };

  const reset = () => {
    setValues(INITIAL);
    setTouched(false);
    setResult("");
    setResetKey((k) => k + 1);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mode === "controlled") {
      setTouched(true);
      const errs = validate(values, t);
      if (Object.keys(errs).length > 0) {
        setResult("");
        return;
      }
      setResult(JSON.stringify(values, null, 2));
    } else {
      // Uncontrolled: baca langsung dari FormData (validasi native via atribut required)
      const data = Object.fromEntries(new FormData(e.currentTarget).entries());
      setResult(JSON.stringify(data, null, 2));
    }
  };

  const controlled = mode === "controlled";

  return (
    <div className="preview-box">
      <div className="playground-toolbar">
        <div className="tool-group">
          <label>{t("Mode:")}</label>
          <Pick
            aria-label={t("Mode:")}
            value={mode}
            onChange={(e) => switchMode(e.target.value as Mode)}
          >
            <option value="controlled">{t("controlled (value + onChange)")}</option>
            <option value="uncontrolled">{t("uncontrolled (defaultValue + FormData)")}</option>
          </Pick>
        </div>
      </div>

      <div className="preview-canvas" style={{ padding: "2.5rem", alignItems: "flex-start" }}>
        <form
          key={resetKey}
          onSubmit={handleSubmit}
          noValidate={controlled}
          className="form-demo-stack"
          style={{ gap: "1.25rem", maxWidth: "480px" }}
        >
          <Input
            name="name"
            label={t("Nama Lengkap")}
            placeholder="Pradnya Kuswara"
            required
            isClearable
            {...(controlled
              ? { value: values.name, onValueChange: (v: string) => set("name", v) }
              : { defaultValue: "" })}
            error={errors.name}
          />

          <Input
            name="email"
            type="email"
            label={t("Email")}
            placeholder={t("nama@perusahaan.com")}
            required
            {...(controlled
              ? { value: values.email, onValueChange: (v: string) => set("email", v) }
              : { defaultValue: "" })}
            error={errors.email}
            helperText={t("Dipakai untuk notifikasi deployment.")}
          />

          <Select
            name="region"
            label={t("Wilayah Server")}
            placeholder={t("Pilih wilayah...")}
            options={REGIONS.map((r) => ({ ...r, label: t(r.label) }))}
            required
            {...(controlled
              ? { value: values.region, onValueChange: (v: string) => set("region", v) }
              : {})}
            error={errors.region}
          />

          <div>
            <div className="form-demo-label">{t("Paket")}</div>
            <RadioGroup
              name="plan"
              aria-label={t("Paket langganan")}
              required
              orientation="horizontal"
              {...(controlled
                ? { value: values.plan, onChange: (v: string) => set("plan", v) }
                : { defaultValue: "pro" })}
            >
              <Radio value="free" label={t("Free")} />
              <Radio value="pro" label="Pro" />
              <Radio value="team" label={t("Team")} />
            </RadioGroup>
          </div>

          <Textarea
            name="bio"
            label={t("Tentang Anda")}
            placeholder={t("Ceritakan singkat peran Anda...")}
            rows={3}
            maxLength={160}
            showCount
            {...(controlled
              ? { value: values.bio, onValueChange: (v: string) => set("bio", v) }
              : { defaultValue: "" })}
          />

          <Switch
            name="newsletter"
            value="yes"
            label={t("Terima newsletter")}
            description={t("Ringkasan rilis dan tips desain sistem tiap bulan.")}
            {...(controlled
              ? { checked: values.newsletter, onChange: (v: boolean) => set("newsletter", v) }
              : { defaultChecked: true })}
          />

          <div>
            <Checkbox
              name="terms"
              value="accepted"
              label={t("Saya menyetujui syarat penggunaan")}
              required
              {...(controlled
                ? { checked: values.terms, onCheckedChange: (v: boolean) => set("terms", v) }
                : { defaultChecked: false })}
            />
            {errors.terms && (
              <div role="alert" className="form-demo-error">
                {errors.terms}
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: "0.75rem" }}>
            <Button type="submit" variant="primary">
              {t("Kirim")}</Button>
            <Button type="button" variant="secondary" onClick={reset}>
              {t("Reset")}</Button>
          </div>
        </form>

        <div className="form-demo-output">
          <div className="form-demo-label">
            {controlled ? t("State saat ini (live)") : t("Hasil FormData (saat submit)")}
          </div>
          <pre>{controlled ? JSON.stringify(values, null, 2) : result || t("// Belum ada data. Isi form lalu klik Kirim.")}</pre>
          {controlled && (
            <>
              <div className="form-demo-label" style={{ marginTop: "1rem" }}>
                {t("Hasil submit")}</div>
              <pre>{result || t("// Belum dikirim, atau masih ada error validasi.")}</pre>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
