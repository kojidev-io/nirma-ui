import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Carousel,
  Countdown,
  CopyButton,
  Link,
  List,
  ListItem,
  Stat,
  Timeline,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  Tree,
  type TreeNode,
} from "@kojidev-io/nirma-ui";
import { Check, Page, Select } from "./ExtraPages";
import { useT } from "../i18n";

type Size = "sm" | "md" | "lg";

// ---------------------------------------------------------------- Link
export function LinkPage() {
  const t = useT();
  const [underline, setUnderline] = useState<"always" | "hover" | "none">("hover");
  const [variant, setVariant] = useState<"primary" | "muted">("primary");
  const [external, setExternal] = useState(false);
  return (
    <Page
      crumb={t("Actions & Layout")}
      title="Link"
      desc={t("Tautan teks dengan fokus yang jelas, opsi garis bawah, dan penanda tautan eksternal.")}
      tab="link"
      toolbar={
        <>
          <Select label={t("Underline")} value={underline} options={["always", "hover", "none"] as const} onChange={setUnderline} />
          <Select label={t("Variant")} value={variant} options={["primary", "muted"] as const} onChange={setVariant} />
          <Check label="external" checked={external} onChange={setExternal} />
        </>
      }
      canvas={
        <Link href="https://example.com" underline={underline} variant={variant} external={external}>
          {t("Baca dokumentasi lengkap")}</Link>
      }
      code={`<Link href="https://example.com" underline="${underline}" variant="${variant}"${external ? " external" : ""}>
  Baca dokumentasi lengkap
</Link>`}
    />
  );
}

// ---------------------------------------------------------------- Toggle
export function TogglePage() {
  const t = useT();
  const [size, setSize] = useState<Size>("md");
  const [variant, setVariant] = useState<"default" | "outline">("outline");
  const [type, setType] = useState<"single" | "multiple">("multiple");
  return (
    <Page
      crumb="Forms & Inputs"
      title="Toggle"
      desc={t("Tombol dengan status tekan (on/off), tunggal atau berkelompok untuk pilihan satu atau banyak.")}
      tab="toggle"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Select label={t("Variant")} value={variant} options={["default", "outline"] as const} onChange={setVariant} />
          <Select label={t("Group type")} value={type} options={["single", "multiple"] as const} onChange={setType} />
        </>
      }
      canvas={
        <>
          <Toggle size={size} variant={variant} defaultPressed>
            {t("Bold")}</Toggle>
          <ToggleGroup key={type} type={type} size={size} variant={variant} defaultValue={["italic"]}>
            <ToggleGroupItem value="bold">B</ToggleGroupItem>
            <ToggleGroupItem value="italic">I</ToggleGroupItem>
            <ToggleGroupItem value="underline">U</ToggleGroupItem>
          </ToggleGroup>
        </>
      }
      code={`<Toggle size="${size}" variant="${variant}" defaultPressed>Bold</Toggle>

<ToggleGroup type="${type}" size="${size}" variant="${variant}" defaultValue={["italic"]}>
  <ToggleGroupItem value="bold">B</ToggleGroupItem>
  <ToggleGroupItem value="italic">I</ToggleGroupItem>
  <ToggleGroupItem value="underline">U</ToggleGroupItem>
</ToggleGroup>`}
    />
  );
}

// ---------------------------------------------------------------- CopyButton
export function CopyButtonPage() {
  const t = useT();
  const [size, setSize] = useState<Size>("md");
  const [withLabel, setWithLabel] = useState(true);
  return (
    <Page
      crumb={t("Actions & Layout")}
      title="Copy Button"
      desc={t("Salin teks ke clipboard dengan umpan balik 'tersalin' yang otomatis kembali normal.")}
      tab="copybutton"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="label" checked={withLabel} onChange={setWithLabel} />
        </>
      }
      canvas={<CopyButton value="pnpm add @kojidev-io/nirma-ui" size={size} label={withLabel ? t("Salin perintah") : undefined} />}
      code={`<CopyButton value="pnpm add @kojidev-io/nirma-ui" size="${size}"${withLabel ? ' label="Salin perintah"' : ""} />`}
    />
  );
}

// ---------------------------------------------------------------- Stat
export function StatPage() {
  const t = useT();
  const [trend, setTrend] = useState<"up" | "down" | "neutral">("up");
  const [withHelper, setWithHelper] = useState(true);
  const [withIcon, setWithIcon] = useState(true);
  const change = trend === "up" ? "+12,5%" : trend === "down" ? "-3,2%" : "0%";
  return (
    <Page
      crumb={t("Data Display")}
      title="Stat"
      desc={t("Kartu metrik ringkas: nilai utama, perubahan, dan konteks pembanding.")}
      tab="stat"
      toolbar={
        <>
          <Select label={t("Trend")} value={trend} options={["up", "down", "neutral"] as const} onChange={setTrend} />
          <Check label="helper" checked={withHelper} onChange={setWithHelper} />
          <Check label="icon" checked={withIcon} onChange={setWithIcon} />
        </>
      }
      canvas={
        <Stat
          label={t("Pendapatan bulan ini")}
          value="Rp 48,2 jt"
          change={change}
          trend={trend}
          helper={withHelper ? t("dibanding bulan lalu") : undefined}
          icon={
            withIcon ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 3v18h18M7 14l4-4 4 4 5-6" />
              </svg>
            ) : undefined
          }
        />
      }
      code={`<Stat
  label="Pendapatan bulan ini"
  value="Rp 48,2 jt"
  change="${change}"
  trend="${trend}"${withHelper ? '\n  helper="dibanding bulan lalu"' : ""}${withIcon ? "\n  icon={<ChartIcon />}" : ""}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Timeline
export function TimelinePage() {
  const t = useT();
  const [withTime, setWithTime] = useState(true);
  const [withDesc, setWithDesc] = useState(true);
  return (
    <Page
      crumb={t("Data Display")}
      title="Timeline"
      desc={t("Urutan kejadian vertikal dengan penanda berwarna untuk riwayat, log, atau status pesanan.")}
      tab="timeline"
      toolbar={
        <>
          <Check label="time" checked={withTime} onChange={setWithTime} />
          <Check label="description" checked={withDesc} onChange={setWithDesc} />
        </>
      }
      canvas={
        <Timeline
          items={[
            { title: t("Pesanan dibuat"), time: withTime ? "09:12" : undefined, description: withDesc ? t("Pembayaran terkonfirmasi.") : undefined, status: "success" },
            { title: t("Sedang dikemas"), time: withTime ? "10:40" : undefined, description: withDesc ? t("Gudang Surabaya menyiapkan paketmu.") : undefined, status: "primary" },
            { title: t("Menunggu kurir"), time: withTime ? t("Perkiraan 13:00") : undefined, status: "warning" },
            { title: t("Diterima"), time: withTime ? "—" : undefined },
          ]}
        />
      }
      code={`<Timeline
  items={[
    { title: "Pesanan dibuat", time: "09:12", description: "Pembayaran terkonfirmasi.", status: "success" },
    { title: "Sedang dikemas", time: "10:40", status: "primary" },
    { title: "Menunggu kurir", status: "warning" },
    { title: "Diterima" },
  ]}
/>`}
    />
  );
}

// ---------------------------------------------------------------- List
export function ListPage() {
  const t = useT();
  const [size, setSize] = useState<Size>("md");
  const [bordered, setBordered] = useState(true);
  const [divided, setDivided] = useState(true);
  const [interactive, setInteractive] = useState(true);
  const [active, setActive] = useState("budi");
  const people = [
    { id: "ayu", name: "Ayu Lestari", role: t("Desainer"), status: t("Aktif") },
    { id: "budi", name: "Budi Santoso", role: t("Engineer"), status: t("Cuti") },
    { id: "citra", name: "Citra Dewi", role: t("Product Manager"), status: t("Aktif") },
  ];
  return (
    <Page
      crumb={t("Data Display")}
      title="List"
      desc={t("Daftar baris dengan elemen kiri/kanan; bisa dibuat interaktif dengan dukungan keyboard.")}
      tab="list"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="bordered" checked={bordered} onChange={setBordered} />
          <Check label="divided" checked={divided} onChange={setDivided} />
          <Check label="interactive" checked={interactive} onChange={setInteractive} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 420 }}>
          <List size={size} bordered={bordered} divided={divided}>
            {people.map((p) => (
              <ListItem
                key={p.id}
                title={p.name}
                description={p.role}
                interactive={interactive}
                active={interactive && active === p.id}
                onClick={() => setActive(p.id)}
                trailing={<Badge size="sm" variant={p.status === "Aktif" ? "success" : "default"}>{p.status}</Badge>}
              />
            ))}
          </List>
        </div>
      }
      code={`<List size="${size}"${bordered ? " bordered" : ""}${divided ? "" : " divided={false}"}>
  <ListItem
    title="Ayu Lestari"
    description="Desainer"${interactive ? "\n    interactive" : ""}
    trailing={<Badge size="sm" variant="success">Aktif</Badge>}
  />
</List>`}
    />
  );
}

// ---------------------------------------------------------------- Tree
const FOLDER_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);
const FILE_ICON = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
  </svg>
);

export function TreePage() {
  const t = useT();
  const [withIcons, setWithIcons] = useState(true);
  const [selected, setSelected] = useState<string | null>("button");
  const data = useMemo<TreeNode[]>(() => {
    const f = withIcons ? FOLDER_ICON : undefined;
    const d = withIcons ? FILE_ICON : undefined;
    return [
      {
        id: "src",
        label: "src",
        icon: f,
        children: [
          {
            id: "components",
            label: "components",
            icon: f,
            children: [
              { id: "button", label: "Button.tsx", icon: d },
              { id: "tree", label: "Tree.tsx", icon: d },
            ],
          },
          { id: "index", label: "index.ts", icon: d },
        ],
      },
      { id: "package", label: "package.json", icon: d },
      { id: "readme", label: t("README.md (nonaktif)"), icon: d, disabled: true },
    ];
  }, [withIcons]);
  return (
    <Page
      crumb={t("Data Display")}
      title="Tree"
      desc={t("Hierarki yang bisa dibuka-tutup dengan navigasi keyboard penuh (panah, Home, End, Enter).")}
      tab="tree"
      toolbar={<Check label="icons" checked={withIcons} onChange={setWithIcons} />}
      canvas={
        <div style={{ width: "100%", maxWidth: 320 }}>
          <Tree
            aria-label={t("Struktur berkas")}
            data={data}
            defaultExpanded={["src", "components"]}
            selected={selected}
            onSelect={(id) => setSelected(id)}
          />
          <p style={{ margin: "0.75rem 0 0", fontSize: "0.8125rem", color: "var(--text-muted)" }}>{t("Dipilih:")}{" "}{selected ?? "—"}</p>
        </div>
      }
      code={`<Tree
  aria-label="Struktur berkas"
  data={[
    { id: "src", label: "src", children: [
      { id: "button", label: "Button.tsx" },
      { id: "index", label: "index.ts" },
    ] },
    { id: "package", label: "package.json" },
  ]}
  defaultExpanded={["src"]}
  onSelect={(id) => console.log(id)}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Countdown
export function CountdownPage() {
  const t = useT();
  const [size, setSize] = useState<Size>("md");
  const [showDays, setShowDays] = useState(true);
  const [done, setDone] = useState(false);
  const [target, setTarget] = useState(() => Date.now() + 2 * 86400_000 + 5 * 3600_000 + 30 * 60_000);
  return (
    <Page
      crumb={t("Data Display")}
      title="Countdown"
      desc={t("Hitung mundur menuju waktu target, diperbarui tiap detik dengan callback saat selesai.")}
      tab="countdown"
      toolbar={
        <>
          <Select label={t("Size")} value={size} options={["sm", "md", "lg"] as const} onChange={setSize} />
          <Check label="days" checked={showDays} onChange={setShowDays} />
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setDone(false);
              setTarget(Date.now() + 8_000);
            }}
          >
            {t("Uji 8 detik")}</Button>
        </>
      }
      canvas={
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-start" }}>
          <Countdown to={target} size={size} showDays={showDays} onComplete={() => setDone(true)} />
          {done && <Badge variant="success" dot>{t("Selesai!")}</Badge>}
        </div>
      }
      code={`<Countdown
  to={new Date("2026-12-31T23:59:59")}
  size="${size}"${showDays ? "" : "\n  showDays={false}"}
  onComplete={() => console.log("Selesai")}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Carousel
export function CarouselPage() {
  const t = useT();
  const [autoPlay, setAutoPlay] = useState(false);
  const [loop, setLoop] = useState(true);
  const [arrows, setArrows] = useState(true);
  const [dots, setDots] = useState(true);
  const slides = [
    { t: t("Token desain"), d: t("Warna, tipografi, dan spasi dari satu sumber.") },
    { t: t("Aksesibel"), d: t("Fokus jelas dan dukungan keyboard di semua komponen.") },
    { t: t("Mode gelap"), d: t("Seluruh komponen mengikuti tema otomatis.") },
  ];
  return (
    <Page
      crumb={t("Data Display")}
      title="Carousel"
      desc={t("Geser antar slide dengan tombol, titik, keyboard, atau swipe; mendukung putar otomatis.")}
      tab="carousel"
      toolbar={
        <>
          <Check label="autoPlay" checked={autoPlay} onChange={setAutoPlay} />
          <Check label="loop" checked={loop} onChange={setLoop} />
          <Check label="arrows" checked={arrows} onChange={setArrows} />
          <Check label="dots" checked={dots} onChange={setDots} />
        </>
      }
      canvas={
        <div style={{ width: "100%", maxWidth: 520 }}>
          <Carousel autoPlay={autoPlay ? 3000 : 0} loop={loop} arrows={arrows} dots={dots}>
            {slides.map((s) => (
              <div key={s.t} style={{ padding: "2.5rem 3rem", minHeight: 160, display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.375rem" }}>
                <strong style={{ fontSize: "1.125rem", color: "var(--text-primary)" }}>{s.t}</strong>
                <span style={{ color: "var(--text-secondary)" }}>{s.d}</span>
              </div>
            ))}
          </Carousel>
        </div>
      }
      code={`<Carousel${autoPlay ? " autoPlay={3000}" : ""}${loop ? "" : " loop={false}"}${arrows ? "" : " arrows={false}"}${dots ? "" : " dots={false}"}>
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
</Carousel>`}
    />
  );
}
