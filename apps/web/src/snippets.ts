/**
 * Contoh kode lengkap untuk tiap playground: import, state, handler, dan JSX
 * yang mencerminkan kontrol yang sedang aktif. Bisa disalin dan dijalankan.
 */

const PKG = "@kojidev-io/nirma-ui";
const q = (v: string) => JSON.stringify(v);

/** Daftar atribut JSX: elemen kosong dibuang, setiap atribut di barisnya sendiri. */
function attrs(list: (string | false | undefined | null)[], indent = "      "): string {
  const items = list.filter(Boolean) as string[];
  return items.length ? "\n" + items.map((a) => indent + a).join("\n") + "\n    " : "";
}

function file(imports: { ui: string[]; react?: string[] }, body: string): string {
  const lines: string[] = [];
  if (imports.react?.length) lines.push(`import { ${imports.react.join(", ")} } from "react";`);
  lines.push(`import { ${imports.ui.join(", ")} } from "${PKG}";`);
  lines.push('import "@kojidev-io/nirma-ui/styles.css";');
  return lines.join("\n") + "\n\n" + body.trim() + "\n";
}

type Size = "sm" | "md" | "lg";

// ---------------------------------------------------------------- Input
export function inputSnippet(s: {
  value: string; variant: string; size: Size; hasError: boolean; disabled: boolean;
}) {
  return file(
    { react: ["useState"], ui: ["Input"] },
    `
export default function EmailField() {
  const [email, setEmail] = useState(${q(s.value)});

  const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);

  return (
    <Input${attrs([
      'name="email"',
      'type="email"',
      'label="Alamat Email"',
      'placeholder="Masukkan email Anda..."',
      "value={email}",
      "onValueChange={setEmail}",
      `variant=${q(s.variant)}`,
      `size=${q(s.size)}`,
      "leftIcon={<MailIcon />}",
      "isClearable",
      "onClear={() => setEmail(\"\")}",
      s.disabled && "disabled",
      "required",
      s.hasError ? 'error="Format email tidak valid"' : 'helperText="Email rahasia, tidak dibagikan."',
    ])}/>
  );
}

// Uncontrolled: biarkan browser menyimpan nilai, baca saat submit lewat FormData
// <Input name="email" defaultValue=${q(s.value)} />
`
  );
}

// ---------------------------------------------------------------- Textarea
export function textareaSnippet(s: {
  value: string; size: Size; showCount: boolean; autoResize: boolean; resize: string;
}) {
  return file(
    { react: ["useState"], ui: ["Textarea"] },
    `
export default function ProjectDescription() {
  const [description, setDescription] = useState(${q(s.value)});

  return (
    <Textarea${attrs([
      'name="description"',
      'label="Deskripsi Proyek"',
      'placeholder="Tuliskan gambaran ringkas mengenai arsitektur sistem Anda..."',
      "value={description}",
      "onValueChange={setDescription}",
      `size=${q(s.size)}`,
      "rows={4}",
      "maxLength={180}",
      s.showCount && "showCount",
      s.autoResize ? "autoResize" : `resize=${q(s.resize)}`,
      'helperText="Gunakan teks yang padat dan informatif."',
      "required",
    ])}/>
  );
}
`
  );
}

// ---------------------------------------------------------------- Select
export function selectSnippet(s: { value: string; size: Size; hasError: boolean }) {
  return file(
    { react: ["useState"], ui: ["Select"] },
    `
const REGIONS = [
  { label: "Indonesia (Jakarta - ap-southeast-3)", value: "id" },
  { label: "Singapore (ap-southeast-1)", value: "sg" },
  { label: "Japan (Tokyo - ap-northeast-1)", value: "jp" },
];

export default function RegionSelect() {
  const [region, setRegion] = useState(${q(s.value)});

  return (
    <Select${attrs([
      'name="region"',
      'label="Negara Asal Server"',
      'placeholder="Pilih wilayah..."',
      "options={REGIONS}",
      "value={region}",
      "onValueChange={setRegion}",
      `size=${q(s.size)}`,
      s.hasError ? 'error="Pilihan wilayah server wajib ditentukan."' : 'helperText="Data center terdekat akan dipilih untuk meminimalkan latensi."',
      "required",
    ])}/>
  );
}
`
  );
}

// ---------------------------------------------------------------- Switch
export function switchSnippet(s: { on1: boolean; on2: boolean; size: Size; labelLeft: boolean }) {
  const pos = s.labelLeft ? ['labelPosition="left"'] : [];
  return file(
    { react: ["useState"], ui: ["Switch"] },
    `
export default function SecuritySettings() {
  const [twoFactor, setTwoFactor] = useState(${s.on1});
  const [autoMaintenance, setAutoMaintenance] = useState(${s.on2});

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <Switch${attrs([
        'name="twoFactor"',
        'label="Autentikasi Dua Faktor (2FA)"',
        'description="Tambahkan lapisan proteksi login menggunakan kode OTP."',
        "checked={twoFactor}",
        "onChange={setTwoFactor}",
        `size=${q(s.size)}`,
        ...pos,
      ], "        ")}      />

      <Switch${attrs([
        'name="autoMaintenance"',
        'label="Mode Pemeliharaan Otomatis"',
        'description="Cadangkan snapshot basis data setiap hari Minggu dini hari."',
        "checked={autoMaintenance}",
        "onChange={setAutoMaintenance}",
        `size=${q(s.size)}`,
        ...pos,
      ], "        ")}      />

      {/* Uncontrolled: <Switch name="beta" defaultChecked /> */}
    </div>
  );
}
`
  );
}

// ---------------------------------------------------------------- Checkbox
export function checkboxSnippet(s: { cb1: boolean; cb2: boolean; indet: boolean; size: Size }) {
  return file(
    { react: ["useState"], ui: ["Checkbox"] },
    `
export default function Permissions() {
  const [read, setRead] = useState(${s.cb1});
  const [write, setWrite] = useState(${s.cb2});
  const allChecked = read && write;
  const someChecked = (read || write) && !allChecked;

  const toggleAll = (checked: boolean) => {
    setRead(checked);
    setWrite(checked);
  };

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Checkbox
        label="Semua izin"
        size=${q(s.size)}
        checked={allChecked}
        indeterminate={someChecked}
        onCheckedChange={toggleAll}
      />

      <Checkbox${attrs([
        'name="permissions"',
        'value="read"',
        'label="Baca data"',
        'description="Melihat dashboard dan laporan."',
        `size=${q(s.size)}`,
        "checked={read}",
        "onCheckedChange={setRead}",
      ], "        ")}      />

      <Checkbox${attrs([
        'name="permissions"',
        'value="write"',
        'label="Tulis data"',
        'description="Membuat dan mengubah konfigurasi."',
        `size=${q(s.size)}`,
        "checked={write}",
        "onCheckedChange={setWrite}",
      ], "        ")}      />

      {/* Uncontrolled: <Checkbox name="terms" defaultChecked /> */}
    </div>
  );
}
`
  );
}

// ---------------------------------------------------------------- Radio
export function radioSnippet(s: { plan: string; variant: string; orientation: string }) {
  return file(
    { react: ["useState"], ui: ["RadioGroup", "Radio"] },
    `
export default function PlanPicker() {
  const [plan, setPlan] = useState(${q(s.plan)});

  return (
    <RadioGroup${attrs([
      'name="subscription"',
      'aria-label="Paket langganan"',
      "value={plan}",
      "onChange={setPlan}",
      `variant=${q(s.variant)}`,
      `orientation=${q(s.orientation)}`,
      "required",
    ])}>
      <Radio value="starter" label="Starter Plan" description="Gratis untuk proyek pribadi." />
      <Radio value="pro" label="Professional Cluster" description="Rp 149.000 / bulan" />
      <Radio value="enterprise" label="Enterprise Grade" description="Dedicated support & SLA." />
    </RadioGroup>
  );
}

// Uncontrolled: <RadioGroup name="subscription" defaultValue="pro">...</RadioGroup>
`
  );
}

// ---------------------------------------------------------------- FilterChip
export function filterChipSnippet(s: { active: string[] }) {
  return file(
    { react: ["useState"], ui: ["FilterChip"] },
    `
const FILTERS = [
  { id: "design", label: "Design Tokens", count: 24 },
  { id: "typescript", label: "TypeScript", count: 42 },
  { id: "accessibility", label: "Accessibility", count: 12 },
];

export default function FilterBar() {
  const [active, setActive] = useState<string[]>(${JSON.stringify(s.active)});

  const toggle = (id: string) =>
    setActive((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {FILTERS.map((f) => (
        <FilterChip
          key={f.id}
          label={f.label}
          count={f.count}
          active={active.includes(f.id)}
          onChange={() => toggle(f.id)}
          onClear={() => setActive((prev) => prev.filter((x) => x !== f.id))}
        />
      ))}
    </div>
  );
}

// Uncontrolled: <FilterChip label="Design" defaultActive onChange={(on) => console.log(on)} />
`
  );
}

// ---------------------------------------------------------------- DatePicker
export function datePickerSnippet(s: {
  value: string; size: Size; presets: boolean; monday: boolean; noWeekend: boolean;
  limit: boolean; clearable: boolean; longFormat: boolean;
}) {
  return file(
    { react: ["useState"], ui: ["DatePicker"] },
    `
${s.noWeekend ? `const isWeekend = (date: string) => [0, 6].includes(new Date(date).getDay());\n` : ""}${s.longFormat ? `const longDate = (date: string) =>\n  new Date(date + "T00:00:00").toLocaleDateString("id-ID", {\n    weekday: "long", day: "numeric", month: "long", year: "numeric",\n  });\n` : ""}
export default function LaunchDate() {
  const [date, setDate] = useState(${q(s.value)}); // format YYYY-MM-DD

  return (
    <DatePicker${attrs([
      'name="launchDate"',
      'label="Tanggal Peluncuran Fitur"',
      "value={date}",
      "onChange={setDate}",
      `size=${q(s.size)}`,
      !s.presets && "showPresets={false}",
      s.limit && 'minDate="2026-10-01"',
      s.limit && 'maxDate="2026-10-31"',
      s.monday && "firstDayOfWeek={1}",
      s.noWeekend && "isDateDisabled={isWeekend}",
      !s.clearable && "isClearable={false}",
      s.longFormat && "formatDisplay={longDate}",
      'helperText="Klik input untuk membuka kalender."',
      "required",
    ])}/>
  );
}

// Uncontrolled: <DatePicker defaultValue="2026-10-07" onChange={console.log} />
`
  );
}

// ---------------------------------------------------------------- TimePicker
export function timePickerSnippet(s: { value: string; size: Size; use12: boolean; step: number }) {
  return file(
    { react: ["useState"], ui: ["TimePicker"] },
    `
export default function BatchSchedule() {
  const [time, setTime] = useState(${q(s.value)}); // format HH:mm

  return (
    <TimePicker${attrs([
      'name="schedule"',
      'label="Jadwal Eksekusi Batch Job"',
      "value={time}",
      "onChange={setTime}",
      `size=${q(s.size)}`,
      s.use12 && "use12Hours",
      s.step !== 1 && `minuteStep={${s.step}}`,
      'helperText="Waktu mengikuti zona waktu server."',
      "required",
    ])}/>
  );
}

// Uncontrolled: <TimePicker defaultValue="14:30" onChange={console.log} />
`
  );
}

// ---------------------------------------------------------------- DateTimePicker
export function dateTimePickerSnippet(s: {
  value: string; size: Size; use12: boolean; monday: boolean; noWeekend: boolean; limit: boolean;
}) {
  return file(
    { react: ["useState"], ui: ["DateTimePicker"] },
    `
${s.noWeekend ? `const isWeekend = (date: string) => [0, 6].includes(new Date(date).getDay());\n` : ""}
export default function PublishSchedule() {
  const [publishAt, setPublishAt] = useState(${q(s.value)}); // format "YYYY-MM-DD HH:mm"

  return (
    <DateTimePicker${attrs([
      'name="publishAt"',
      'label="Jadwal Publikasi Konten"',
      "value={publishAt}",
      "onChange={setPublishAt}",
      `size=${q(s.size)}`,
      s.use12 && "use12Hours",
      s.limit && 'minDate="2026-10-01"',
      s.limit && 'maxDate="2026-10-31"',
      s.monday && "firstDayOfWeek={1}",
      s.noWeekend && "isDateDisabled={isWeekend}",
      'helperText="Pilih tanggal di kiri dan jam di kanan."',
      "required",
    ])}/>
  );
}
`
  );
}

// ---------------------------------------------------------------- DateRangePicker
export function dateRangeSnippet(s: { start: string; end: string; monday: boolean; limit: boolean }) {
  return file(
    { react: ["useState"], ui: ["DateRangePicker"] },
    `
export default function AnalyticsPeriod() {
  const [range, setRange] = useState({
    startDate: ${q(s.start)},
    endDate: ${q(s.end)},
  });

  return (
    <DateRangePicker${attrs([
      'label="Filter Periode Analitik"',
      "value={range}",
      "onChange={setRange}",
      s.limit && 'minDate="2026-10-01"',
      s.limit && 'maxDate="2026-10-31"',
      s.monday && "firstDayOfWeek={1}",
    ])}/>
  );
}

// Uncontrolled: <DateRangePicker defaultValue={{ startDate: "2026-10-01", endDate: "2026-10-07" }} />
`
  );
}

// ---------------------------------------------------------------- Calendar
export function calendarSnippet(s: {
  mode: "single" | "range"; value: string; start: string; end: string;
  monday: boolean; noWeekend: boolean; limit: boolean;
}) {
  const range = s.mode === "range";
  return file(
    { react: ["useState"], ui: ["Calendar"] },
    `
${s.noWeekend ? `const isWeekend = (date: string) => [0, 6].includes(new Date(date).getDay());\n` : ""}
export default function InlineCalendar() {
  ${range ? `const [range, setRange] = useState({ startDate: ${q(s.start)}, endDate: ${q(s.end)} });` : `const [date, setDate] = useState(${q(s.value)}); // format YYYY-MM-DD`}

  return (
    <Calendar${attrs([
      `mode=${q(s.mode)}`,
      range ? "rangeValue={range}" : "value={date}",
      range ? "onRangeChange={setRange}" : "onChange={setDate}",
      s.limit && 'minDate="2026-10-01"',
      s.limit && 'maxDate="2026-10-31"',
      s.monday && "firstDayOfWeek={1}",
      s.noWeekend && "isDateDisabled={isWeekend}",
      "showTodayButton",
      "showClearButton",
      range ? 'onClear={() => setRange({ startDate: "", endDate: "" })}' : 'onClear={() => setDate("")}',
    ])}/>
  );
}
`
  );
}

// ---------------------------------------------------------------- Button
export function buttonSnippet(s: {
  variant: string; size: Size; loading: boolean; disabled: boolean; fullWidth: boolean; text: string;
}) {
  return file(
    { react: ["useState"], ui: ["Button"] },
    `
export default function SaveButton() {
  const [saving, setSaving] = useState(${s.loading});

  const handleClick = async () => {
    setSaving(true);
    await fetch("/api/save", { method: "POST" });
    setSaving(false);
  };

  return (
    <Button${attrs([
      `variant=${q(s.variant)}`,
      `size=${q(s.size)}`,
      "isLoading={saving}",
      s.disabled && "disabled",
      s.fullWidth && "fullWidth",
      "leftIcon={<SaveIcon />}",
      "onClick={handleClick}",
    ])}>
      ${s.text}
    </Button>
  );
}
`
  );
}

// ---------------------------------------------------------------- Badge
export function badgeSnippet(s: {
  variant: string; size: Size; dot: boolean; ping: boolean; icon: boolean; removable: boolean; text: string;
}) {
  return file(
    { react: ["useState"], ui: ["Badge"] },
    `
export default function StatusBadge() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <Badge${attrs([
      `variant=${q(s.variant)}`,
      `size=${q(s.size)}`,
      s.dot && "dot",
      s.dot && s.ping && "ping",
      s.icon && "icon={<CheckIcon />}",
      s.removable && "onRemove={() => setVisible(false)}",
    ])}>
      ${s.text}
    </Badge>
  );
}
`
  );
}

// ---------------------------------------------------------------- Card
export function cardSnippet(s: { variant: string; hoverable: boolean }) {
  return file(
    { ui: ["Card", "CardHeader", "CardTitle", "CardDescription", "CardContent", "CardFooter", "Badge", "Button"] },
    `
export default function AnalyticsCard() {
  return (
    <Card variant=${q(s.variant)}${s.hoverable ? " hoverable" : ""} style={{ maxWidth: 420 }}>
      <CardHeader>
        <CardTitle as="h3">Enterprise Analytics</CardTitle>
        <CardDescription>Real-time telemetry and throughput reports.</CardDescription>
      </CardHeader>

      <CardContent>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span>Uptime</span>
          <strong>99.98%</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span>API Latency</span>
          <Badge variant="success" size="sm">24ms</Badge>
        </div>
      </CardContent>

      <CardFooter>
        <Button variant="secondary" size="sm">Detail</Button>
        <Button variant="primary" size="sm">Manage</Button>
      </CardFooter>
    </Card>
  );
}
`
  );
}

// ---------------------------------------------------------------- Accordion
export function accordionSnippet(s: { collapsible: boolean }) {
  return file(
    { react: ["useState"], ui: ["Accordion", "AccordionItem", "AccordionTrigger", "AccordionContent"] },
    `
const FAQ = [
  { id: "item-1", q: "Bagaimana cara menginstal library ini?", a: "Jalankan \`pnpm add @kojidev-io/nirma-ui\` lalu impor styles.css." },
  { id: "item-2", q: "Apakah mendukung dark mode?", a: "Ya, setel atribut data-theme pada elemen <html>." },
  { id: "item-3", q: "Bagaimana dengan kustomisasi CSS?", a: "Setiap komponen menerima className dan memakai CSS variables." },
];

export default function FaqAccordion() {
  // Controlled: state ada di parent. Hapus value/onValueChange untuk mode uncontrolled
  // dan gunakan defaultValue="item-1".
  const [open, setOpen] = useState<string[]>(["item-1"]);

  return (
    <Accordion
      type="single"${s.collapsible ? "" : "\n      collapsible={false}"}
      value={open}
      onValueChange={setOpen}
    >
      {FAQ.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

// Banyak panel sekaligus: <Accordion type="multiple" defaultValue={["item-1", "item-2"]}>
`
  );
}

// ---------------------------------------------------------------- Avatar
export function avatarSnippet(s: { size: string; shape: string; status: string }) {
  return file(
    { ui: ["Avatar"] },
    `
export default function UserAvatars() {
  return (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      {/* Dengan gambar; jika gagal dimuat, inisial dari alt/name ditampilkan */}
      <Avatar${attrs([
        'src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"',
        'alt="Pradnya Kuswara"',
        `size=${q(s.size)}`,
        `shape=${q(s.shape)}`,
        `status=${q(s.status)}`,
      ], "        ")}      />

      {/* Tanpa gambar: inisial otomatis dari prop name */}
      <Avatar${attrs([
        'name="Budi Santoso"',
        `size=${q(s.size)}`,
        `shape=${q(s.shape)}`,
        `status=${q(s.status)}`,
      ], "        ")}      />

      {/* Fallback kustom */}
      <Avatar size=${q(s.size)} fallback={<UserIcon />} />
    </div>
  );
}
`
  );
}

export function avatarGroupSnippet() {
  return file(
    { ui: ["Avatar", "AvatarGroup"] },
    `
const TEAM = [
  { name: "Pradnya Kuswara", src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
  { name: "Budi Santoso" },
  { name: "Citra Lestari" },
  { name: "Dewi Anggraini" },
  { name: "Eko Prasetyo" },
];

export default function TeamStack() {
  return (
    <AvatarGroup max={4} size="md">
      {TEAM.map((member) => (
        <Avatar key={member.name} name={member.name} src={member.src} />
      ))}
    </AvatarGroup>
  );
}
`
  );
}

// ---------------------------------------------------------------- Kbd
export function kbdSnippet() {
  return file(
    { react: ["useEffect", "useState"], ui: ["Kbd", "Button"] },
    `
export default function SearchTrigger() {
  const [open, setOpen] = useState(false);

  // Buka pencarian dengan ⌘K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        <span>Search docs...</span>
        <Kbd size="sm">⌘</Kbd>
        <Kbd size="sm">K</Kbd>
      </Button>
      {open && <SearchDialog onClose={() => setOpen(false)} />}
    </>
  );
}
`
  );
}

// ---------------------------------------------------------------- ChatBubble
export function chatBubbleSnippet() {
  return file(
    { ui: ["ChatBubble", "ChatBubbleHeader", "ChatBubbleMessage", "ChatBubbleFooter", "Avatar"] },
    `
const MESSAGES = [
  { id: 1, from: "Pradnya", me: false, time: "12:45 PM", text: "Halo! Apakah komponen baru sudah selesai?" },
  { id: 2, from: "You", me: true, time: "12:46 PM", text: "Sudah! Desain clean dan siap dipakai." },
];

export default function Conversation() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 480 }}>
      {MESSAGES.map((m) => (
        <ChatBubble key={m.id} placement={m.me ? "end" : "start"}>
          <ChatBubbleHeader>
            <Avatar name={m.from} size="xs" />
            <span>{m.from}</span>
            <span>{m.time}</span>
          </ChatBubbleHeader>
          <ChatBubbleMessage variant={m.me ? "primary" : "default"}>
            {m.text}
          </ChatBubbleMessage>
          {m.me && <ChatBubbleFooter>Delivered ✓✓</ChatBubbleFooter>}
        </ChatBubble>
      ))}
    </div>
  );
}
`
  );
}
