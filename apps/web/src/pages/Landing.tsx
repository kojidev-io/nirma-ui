import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import {
  Alert, AvatarGroup, Avatar, Badge, Button, Calendar, CopyButton, Input, OTPInput, Progress, Rating,
  SegmentedControl, Slider, Switch, Table, THEME_NAMES, ThemeProvider, createColumnHelper,
} from "@kojidev-io/nirma-ui";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useT, type TFunction } from "../i18n";
import styles from "./Landing.module.css";

/** Komponen asli yang melayang di sekeliling judul: [halaman, x%, y%, miring, kedalaman, isi]. */
const floats = (t: TFunction): [string, number, number, number, number, ReactNode][] => [
  ["button", 6, 56, -5, 1.4, <Button key="c">{t("Simpan")}</Button>],
  ["switch", 9, 31, 4, 0.8, <Switch key="c" label={t("Notifikasi")} defaultChecked />],
  ["rating", 22, 13, -6, 1, <Rating key="c" defaultValue={4} aria-label={t("Nilai")} />],
  ["badge", 43, 7, 3, 0.6, <div key="c" className={styles.row}><Badge variant="success">success</Badge><Badge variant="warning">warning</Badge><Badge variant="primary">{t("Baru")}</Badge></div>],
  ["avatar", 65, 12, -4, 1.2, <AvatarGroup key="c" className={styles.faces}><Avatar name="Ayu Lestari" /><Avatar name="Budi Santoso" /><Avatar name="Citra Dewi" /></AvatarGroup>],
  ["input", 79, 30, 5, 0.9, <Input key="c" aria-label={t("Nama")} placeholder={t("Nama")} />],
  ["segmented", 82, 57, -3, 1.3, <SegmentedControl key="c" aria-label={t("Tema")} defaultValue="a" options={[{ value: "a", label: t("Light") }, { value: "b", label: t("Night") }]} />],
  ["otpinput", 63, 80, 4, 1.1, <OTPInput key="c" length={4} defaultValue="2608" size="sm" />],
  ["progress", 35, 84, -4, 0.7, <div key="c" className={styles.wide}><Progress value={68} aria-label="68%" /></div>],
  ["slider", 14, 78, 5, 1, <div key="c" className={styles.wide}><Slider aria-label={t("Nilai")} defaultValue={40} /></div>],
];

/** Coretan tangan milik halaman ini; garisnya "digambar" lewat stroke-dashoffset. */
function Scribbles() {
  const draw = (d: string, color: string, width: number, delay: number) => (
    <path d={d} pathLength={1} stroke={color} strokeWidth={width} style={{ animationDelay: `${delay}s` }} />
  );
  return (
    <svg className={styles.scribbles} viewBox="0 0 1000 420" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {draw("M118 318C300 286 520 300 884 268", "#22D3C5", 10, 0.3)}
      {draw("M176 342C360 318 500 326 690 312", "#22D3C5", 8, 0.7)}
      {draw("M860 92c60 26 56 120-8 138-46 12-66-44-22-52 52-10 66 62 20 108", "#4C8DF6", 9, 0.9)}
      {draw("M120 122c22-52 92-66 96-26 3 34-62 46-70 6-6-34 26-72 70-74", "#FFB020", 8, 1.2)}
      {draw("M500 28v44M481 39l38 22M519 39l-38 22", "#4C8DF6", 9, 1.5)}
      {draw("M866 356l14 30M900 344l26 22M838 372l-2 32", "#FFB020", 7, 1.8)}
    </svg>
  );
}

function Hero() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  return (
    <section
      ref={ref}
      className={styles.hero}
      onPointerMove={(e) => {
        ref.current?.style.setProperty("--mx", String(e.clientX / innerWidth - 0.5));
        ref.current?.style.setProperty("--my", String(e.clientY / innerHeight - 0.5));
      }}
    >
      {floats(t).map(([id, x, y, tilt, depth, node], i) => (
        <div key={id} className={styles.float} style={{ "--x": `${x}%`, "--y": `${y}%`, "--tilt": `${tilt}deg`, "--depth": depth, "--i": i } as CSSProperties}>
          {/* Pratinjau hanya untuk dilihat; seluruh kartu adalah tautan ke halamannya. */}
          <div className={styles.floatInner} {...{ inert: "" }}>{node}</div>
          <a className={styles.cover} href={`#/${id}`} aria-label={id} />
        </div>
      ))}
      <div className={styles.title}>
        <div className={styles.mark}>
          <Scribbles />
          <h1>NirmaUI</h1>
        </div>
        <p>{t("Design system React. Komponen, token, dan tema.")}</p>
      </div>
      <p className={styles.tagline}>
        {t("Satu sistem,")}
        <span>{t("setiap layar")}</span>
      </p>
      <span className={styles.scroll} aria-hidden="true">{t("Scroll")} <ArrowDown size={14} /></span>
    </section>
  );
}

function Words({ componentCount }: { componentCount: number }) {
  const t = useT();
  const words = [["components", t("Komponen"), String(componentCount)], ["foundations", "Token", "CSS"], ["themes", t("Tema"), String(THEME_NAMES.length)]];
  return (
    <section className={styles.words}>
      <div className={styles.wordsGrid}>
        <p>{t("{count} komponen React yang berbagi token yang sama. Ganti temanya, dan semua layar ikut berubah tanpa menyentuh kode komponen.", { count: componentCount })}</p>
        <ul>
          {words.map(([id, label, note]) => (
            <li key={id}>
              <a href={`#/${id}`}>{label}<sup>{note}</sup></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Person = { name: string; role: string; status: string };
const col = createColumnHelper<Person>();

function TableDemo() {
  const t = useT();
  const data: Person[] = [
    { name: "Ayu Lestari", role: "Designer", status: "success" },
    { name: "Budi Santoso", role: "Engineer", status: "warning" },
    { name: "Citra Dewi", role: "Product", status: "success" },
    { name: "Dimas Putra", role: "Engineer", status: "danger" },
  ];
  return (
    <Table
      data={data}
      columns={[
        col.accessor("name", { header: t("Nama") }),
        col.accessor("role", { header: t("Peran") }),
        col.accessor("status", { header: "Status", cell: (c) => <Badge variant={c.getValue() as "success"}>{c.getValue()}</Badge> }),
      ]}
    />
  );
}

/** Deret sorotan: scroll ke bawah menggeser deret ke samping (layar lebar saja). */
function Spotlight() {
  const t = useT();
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLElement>(null);

  const slides: [string, string, string, ReactNode][] = [
    ["table", "Table", t("Urut, filter, dan pilih baris."), <TableDemo key="d" />],
    ["datepicker", "Calendar", t("Pilih satu tanggal atau rentang."), <Calendar key="d" mode="single" />],
    ["form", "Form", t("Label, bantuan, dan error yang konsisten."), (
      <div key="d" className={styles.form}>
        <Input label={t("Nama")} placeholder="Ayu Lestari" />
        <Input label="Email" placeholder="ayu@contoh.example" />
        <Switch label={t("Notifikasi")} defaultChecked />
        <Button fullWidth>{t("Simpan")}</Button>
      </div>
    )],
    ["alert", t("Umpan balik"), t("Pesan yang jelas untuk setiap keadaan."), (
      <div key="d" className={styles.form}>
        <Alert variant="success" title={t("Tersimpan")}>{t("Perubahan sudah diterapkan.")}</Alert>
        <Alert variant="warning" title={t("Perlu dicek")}>{t("Masih ada field yang kosong.")}</Alert>
        <Alert variant="danger" title={t("Gagal")}>{t("Koneksi terputus. Coba lagi.")}</Alert>
      </div>
    )],
  ];

  useEffect(() => {
    const update = () => {
      const o = outer.current, tr = track.current;
      if (!o || !tr) return;
      const span = o.offsetHeight - innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -o.getBoundingClientRect().top / span)) : 0;
      tr.style.setProperty("--shift", `${-p * Math.max(0, tr.scrollWidth - tr.parentElement!.clientWidth)}px`);
      if (count.current) count.current.textContent = String(Math.round(p * (slides.length - 1)) + 1).padStart(2, "0");
      o.style.setProperty("--p", String(p));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [slides.length]);

  return (
    <section ref={outer} className={styles.spot} style={{ "--n": slides.length } as CSSProperties}>
      <div className={styles.spotStick}>
        <div className={styles.spotHead}>
          <h2>{t("Sorotan")}</h2>
          <a href="#/components">{t("Lihat komponen")} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className={styles.viewport}>
          <div ref={track} className={styles.track}>
            {slides.map(([id, name, desc, demo]) => (
              <article key={id} className={styles.slide}>
                <div className={styles.stage}>{demo}</div>
                <a href={`#/${id}`} className={styles.slideName}>
                  <span><strong>{name}</strong>{desc}</span>
                  <ArrowUpRight size={24} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.counter} aria-hidden="true">
          <b ref={count}>01</b>
          <i />
          {String(slides.length).padStart(2, "0")}
        </div>
      </div>
    </section>
  );
}

export function Landing({ componentCount }: { componentCount: number }) {
  const t = useT();
  const go = (id: string) => () => { location.hash = `#/${id}`; };
  return (
    <div>
      <Hero />
      <Words componentCount={componentCount} />
      <Spotlight />
      <a href="#/components" className={styles.all}>
        {t("Lihat semua komponen")} <ArrowUpRight aria-hidden="true" />
      </a>
      <ThemeProvider theme="dark" scoped className={styles.dark}>
        <p className={styles.kicker}>{t("Theme generator")}</p>
        <h2>{t("Satu komponen, banyak tema")}</h2>
        <p>{t("Setiap tema punya warna, radius, padding, tinggi kontrol, border, bayangan, dan font sendiri.")}</p>
        <div className={styles.themes}>
          {THEME_NAMES.map((name) => (
            <ThemeProvider key={name} theme={name} scoped className={styles.theme}>
              <strong>{name}</strong>
              <Button size="sm">{t("Simpan")}</Button>
            </ThemeProvider>
          ))}
        </div>
        <Button size="lg" onClick={go("theme-generator")}>{t("Buat tema sendiri")}</Button>
      </ThemeProvider>
      <section className={styles.cta}>
        <h2>{t("Mari bangun layarnya.")}</h2>
        <button type="button" onClick={go("installation")}>{t("Mulai memakai")}</button>
        <p>
          <code>pnpm add @kojidev-io/nirma-ui</code>
          <CopyButton value="pnpm add @kojidev-io/nirma-ui" size="sm" />
        </p>
      </section>
    </div>
  );
}
