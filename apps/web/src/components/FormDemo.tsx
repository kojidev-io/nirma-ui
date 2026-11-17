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
} from "@pradnyakuswara/ui";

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

function validate(v: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!v.name.trim()) errors.name = "Nama wajib diisi.";
  if (!EMAIL_RE.test(v.email)) errors.email = "Format email tidak valid.";
  if (!v.region) errors.region = "Pilih wilayah server.";
  if (!v.terms) errors.terms = "Anda harus menyetujui syarat penggunaan.";
  return errors;
}

export function FormDemo() {
  const [mode, setMode] = useState<Mode>("controlled");
  const [values, setValues] = useState<FormState>(INITIAL);
  const [touched, setTouched] = useState(false);
  const [result, setResult] = useState<string>("");
  const [resetKey, setResetKey] = useState(0);

  const errors = touched ? validate(values) : {};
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
      const errs = validate(values);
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
          <label>Mode:</label>
          <select
            className="select-control"
            value={mode}
            onChange={(e) => switchMode(e.target.value as Mode)}
          >
            <option value="controlled">controlled (value + onChange)</option>
            <option value="uncontrolled">uncontrolled (defaultValue + FormData)</option>
          </select>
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
            label="Nama Lengkap"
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
            label="Email"
            placeholder="nama@perusahaan.com"
            required
            {...(controlled
              ? { value: values.email, onValueChange: (v: string) => set("email", v) }
              : { defaultValue: "" })}
            error={errors.email}
            helperText="Dipakai untuk notifikasi deployment."
          />

          <Select
            name="region"
            label="Wilayah Server"
            placeholder="Pilih wilayah..."
            options={REGIONS}
            required
            {...(controlled
              ? { value: values.region, onValueChange: (v: string) => set("region", v) }
              : {})}
            error={errors.region}
          />

          <div>
            <div className="form-demo-label">Paket</div>
            <RadioGroup
              name="plan"
              aria-label="Paket langganan"
              required
              orientation="horizontal"
              {...(controlled
                ? { value: values.plan, onChange: (v: string) => set("plan", v) }
                : { defaultValue: "pro" })}
            >
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro" />
              <Radio value="team" label="Team" />
            </RadioGroup>
          </div>

          <Textarea
            name="bio"
            label="Tentang Anda"
            placeholder="Ceritakan singkat peran Anda..."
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
            label="Terima newsletter"
            description="Ringkasan rilis dan tips desain sistem tiap bulan."
            {...(controlled
              ? { checked: values.newsletter, onChange: (v: boolean) => set("newsletter", v) }
              : { defaultChecked: true })}
          />

          <div>
            <Checkbox
              name="terms"
              value="accepted"
              label="Saya menyetujui syarat penggunaan"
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
              Kirim
            </Button>
            <Button type="button" variant="secondary" onClick={reset}>
              Reset
            </Button>
          </div>
        </form>

        <div className="form-demo-output">
          <div className="form-demo-label">
            {controlled ? "State saat ini (live)" : "Hasil FormData (saat submit)"}
          </div>
          <pre>{controlled ? JSON.stringify(values, null, 2) : result || "// Belum ada data. Isi form lalu klik Kirim."}</pre>
          {controlled && (
            <>
              <div className="form-demo-label" style={{ marginTop: "1rem" }}>
                Hasil submit
              </div>
              <pre>{result || "// Belum dikirim, atau masih ada error validasi."}</pre>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
