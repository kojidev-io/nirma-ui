import { useState, type ReactNode } from "react";
import {
  Alert,
  AlertDialog,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Link,
  Skeleton,
  Spinner,
} from "@kojidev-io/nirma-ui";
import { useT } from "../i18n";
import styles from "./FoundationPages.module.css";

function Page({ crumb, title, desc, children }: { crumb?: string; title: string; desc: string; children: ReactNode }) {
  return (
    <div>
      {crumb && <div className="breadcrumb">{crumb} / {title}</div>}
      <header className="page-header">
        <h1 className="page-title">{title}</h1>
        <p className="page-desc">{desc}</p>
      </header>
      {children}
    </div>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <div className="section-block">
      <h2 className="section-heading">{title}</h2>
      {note && <p className="token-note">{note}</p>}
      {children}
    </div>
  );
}

function Rules({ items }: { items: string[] }) {
  return (
    <ul className="token-rules">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function DoDont({ dos, donts }: { dos: string[]; donts: string[] }) {
  const t = useT();
  return (
    <div className={styles.grid}>
      <Card>
        <CardHeader><Badge variant="success">{t("Lakukan")}</Badge></CardHeader>
        <CardContent><Rules items={dos} /></CardContent>
      </Card>
      <Card>
        <CardHeader><Badge variant="danger">{t("Hindari")}</Badge></CardHeader>
        <CardContent><Rules items={donts} /></CardContent>
      </Card>
    </div>
  );
}

/* ----------------------------------------------------------- Foundations */

export function PrinciplesPage() {
  const t = useT();
  const principles: [string, string][] = [
    [t("Warna punya arti"), t("Warna hanya untuk aksi dan status. Selain itu ink dan putih.")],
    [t("Garis, bukan bayangan"), t("Struktur dibentuk hairline 1px. Bayangan hanya untuk lapisan yang mengambang.")],
    [t("Padat dan tenang"), t("Satu baris data satu baris tinggi. Ruang dipakai untuk memisahkan, bukan menghias.")],
    [t("Data tampil sebagai data"), t("Tunjukkan angka, label, atau sel tabel, bukan kalimat yang mengulangnya.")],
  ];
  return (
    <Page crumb="Foundations" title={t("Prinsip desain")} desc={t("Empat prinsip untuk memutuskan saat aturan yang lebih rinci tidak ada.")}>
      <div className={styles.grid}>
        {principles.map(([title, desc]) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{desc}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </Page>
  );
}

const MOTION = [
  ["150ms", "--ease-standard", "Perubahan warna dan border"],
  ["200ms", "--duration-card", "Kartu terangkat saat hover"],
  ["—", "--ease-out-expo", "Panel yang masuk ke layar"],
] as const;

export function MotionPage() {
  const t = useT();
  return (
    <Page crumb="Foundations" title={t("Gerak")} desc={t("Gerak memberi tahu apa yang berubah. Singkat, dan tidak pernah jadi dekorasi.")}>
      <Section title={t("Token")}>
        <div className="token-table">
          {MOTION.map(([duration, token, use]) => (
            <div key={token} className="token-row token-row-static">
              <span className="token-row-meta"><code>{token}</code></span>
              <span className="token-value">{duration}</span>
              <span className="token-use">{t(use)}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title={t("Aturan")}>
        <Rules items={[
          t("Hormati prefers-reduced-motion."),
          t("Jangan menahan pengguna: aksi tidak menunggu animasi selesai."),
          t("Loading lebih dari sesaat memakai Spinner atau Skeleton, bukan animasi buatan sendiri."),
        ]} />
      </Section>
    </Page>
  );
}

export function AccessibilityPage() {
  const t = useT();
  return (
    <Page crumb="Foundations" title={t("Aksesibilitas")} desc={t("Target dasar: WCAG 2.1 AA.")}>
      <Section title={t("Aturan")}>
        <Rules items={[
          t("Kontras teks minimal 4.5:1. Tema bawaan dan tema acak diuji terhadap angka ini."),
          t("Setiap kontrol bisa dipakai dengan keyboard dan punya ring fokus yang terlihat."),
          t("Warna bukan satu-satunya penanda: sertakan teks atau ikon."),
          t("Setiap field punya label; placeholder bukan label."),
          t("Di ponsel, target sentuh 44px dan teks input 16px."),
        ]} />
      </Section>
    </Page>
  );
}

/* ----------------------------------------------------------------- Brand */

export function LogoPage() {
  const t = useT();
  return (
    <Page crumb="Brand" title="Logo" desc={t("Huruf N dari tiga kapsul dengan lipatan bergradasi biru ke toska.")}>
      <Section title="Monogram" note={t("Versi utama: berwarna, tanpa kotak latar, sama dengan favicon.")}>
        <div className={styles.logos}>
          <figure className={styles.logoBox}><img src="/favicon.svg" alt="NirmaUI" width={96} height={96} /></figure>
          <figure className={styles.logoBox} data-on="dark"><img src="/favicon.svg" alt="NirmaUI" width={96} height={96} /></figure>
          <figure className={styles.logoBox}><img src="/favicon.svg" alt="NirmaUI" width={32} height={32} /></figure>
        </div>
        <p><Link href="/favicon.svg" download="nirmaui-monogram.svg">{t("Unduh SVG")}</Link>{" · "}<Link href="/logo-mono.svg" download="nirmaui-mono.svg">{t("Unduh SVG satu warna")}</Link></p>
      </Section>
      <Section title={t("Pemakaian")}>
        <DoDont
          dos={[
            t("Beri ruang kosong di sekeliling minimal seperempat lebar logo."),
            t("Pakai ukuran minimal 24px."),
          ]}
          donts={[
            t("Mengubah warna, memiringkan, atau meregangkan logo."),
            t("Menambah bayangan, kotak latar, atau efek cahaya."),
          ]}
        />
      </Section>
    </Page>
  );
}

export function VoicePage() {
  const t = useT();
  return (
    <Page crumb="Brand" title={t("Suara & tulisan")} desc={t("Lugas, tenang, dan membantu. Antarmuka tidak perlu menjelaskan dirinya sendiri.")}>
      <Section title={t("Aturan")}>
        <Rules items={[
          t("Sentence case di tombol, judul, dan heading tabel."),
          t("Label tombol menyebut aksinya: Simpan perubahan, bukan OK."),
          t("Pesan error menyebut apa yang terjadi dan apa yang harus dilakukan."),
        ]} />
      </Section>
      <Section title={t("Contoh")}>
        <DoDont
          dos={[t("Gagal menyimpan. Periksa koneksi lalu coba lagi."), t("Hapus 3 file"), t("Belum ada proyek. Buat proyek pertama.")]}
          donts={[t("Terjadi kesalahan!"), t("Ya"), t("Tidak ada data.")]}
        />
      </Section>
    </Page>
  );
}

/* -------------------------------------------------------------- Patterns */

export function FeedbackPatternPage() {
  const t = useT();
  return (
    <Page crumb="Patterns" title={t("Umpan balik & status")} desc={t("Pilih komponen berdasarkan apa yang sedang terjadi.")}>
      <Section title={t("Memuat")} note={t("Skeleton bila bentuk konten sudah diketahui, Spinner bila belum.")}>
        <div className={styles.demo}>
          <Spinner />
          <div className={styles.fill}><Skeleton /></div>
        </div>
      </Section>
      <Section title={t("Hasil aksi")} note={t("Alert untuk pesan yang perlu tetap terlihat, Toast untuk konfirmasi singkat.")}>
        <Alert variant="success">{t("Perubahan tersimpan.")}</Alert>
        <Alert variant="danger">{t("Gagal menyimpan. Periksa koneksi lalu coba lagi.")}</Alert>
      </Section>
      <Section title={t("Kosong")} note={t("Jelaskan kondisinya dan beri satu aksi.")}>
        <EmptyState title={t("Belum ada proyek. Buat proyek pertama.")} action={<Button>{t("Buat proyek")}</Button>} />
      </Section>
    </Page>
  );
}

export function DestructivePatternPage() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <Page crumb="Patterns" title={t("Aksi destruktif")} desc={t("Aksi yang tidak bisa dibatalkan selalu diminta konfirmasi.")}>
      <Section title={t("Contoh")}>
        <div className={styles.demo}>
          <Button variant="danger" onClick={() => setOpen(true)}>{t("Hapus 3 file")}</Button>
        </div>
        <AlertDialog
          open={open}
          variant="danger"
          title={t("Hapus 3 file?")}
          description={t("File yang dihapus tidak bisa dikembalikan.")}
          confirmLabel={t("Hapus 3 file")}
          onCancel={() => setOpen(false)}
          onConfirm={() => setOpen(false)}
        />
      </Section>
      <Section title={t("Aturan")}>
        <Rules items={[
          t("Judul menyebut aksi dan objeknya."),
          t("Deskripsi menyebut akibatnya."),
          t("Tombol konfirmasi mengulang aksinya, bukan sekadar Ya."),
        ]} />
      </Section>
    </Page>
  );
}
