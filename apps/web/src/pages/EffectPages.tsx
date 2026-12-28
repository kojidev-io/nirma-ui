import { useState } from "react";
import { Aura, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Diff, Hover3DCard, HoverGallery } from "@kojidev-io/nirma-ui";
import { Check, Page, Select } from "./ExtraPages";
import { useT } from "../i18n";

/** Gambar contoh buatan sendiri (SVG), jadi demo tidak bergantung pada berkas luar. */
const art = (bg: string, fg: string, shape: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${bg}"/><g fill="${fg}">${shape}</g></svg>`)}`;
const CIRCLE = '<circle cx="200" cy="150" r="80"/>';
const SQUARE = '<rect x="125" y="75" width="150" height="150" rx="16"/>';
const TRIANGLE = '<path d="M200 65 290 225H110z"/>';
const STRIPES = '<path d="M90 90h220v24H90zM90 138h220v24H90zM90 186h220v24H90z"/>';

// ---------------------------------------------------------------- Aura
export function AuraPage() {
  const t = useT();
  const [variant, setVariant] = useState<"orbit" | "pulse" | "static">("orbit");
  const [tone, setTone] = useState<"primary" | "success" | "warning" | "danger">("primary");
  return (
    <Page
      crumb={t("Data Display")}
      title="Aura"
      desc={t("Cincin tipis satu warna untuk menandai satu hal yang sedang penting. Pakai hemat, paling banyak satu per layar.")}
      tab="aura"
      toolbar={
        <>
          <Select label={t("Variant")} value={variant} options={["orbit", "pulse", "static"] as const} onChange={setVariant} />
          <Select label={t("Tone")} value={tone} options={["primary", "success", "warning", "danger"] as const} onChange={setTone} />
        </>
      }
      canvas={
        <Aura variant={variant} tone={tone}>
          <Card>
            <CardHeader>
              <CardTitle>{t("Paket Tim")}</CardTitle>
              <CardDescription>{t("Paling banyak dipilih bulan ini.")}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button>{t("Pilih paket")}</Button>
            </CardContent>
          </Card>
        </Aura>
      }
      code={`<Aura variant="${variant}" tone="${tone}">
  <Card>...</Card>
</Aura>`}
    />
  );
}

// ---------------------------------------------------------------- Diff
export function DiffPage() {
  const t = useT();
  const [position, setPosition] = useState(50);
  return (
    <Page
      crumb={t("Data Display")}
      title="Diff"
      desc={t("Bandingkan dua tampilan dengan menggeser pembatas, memakai mouse, sentuhan, atau tombol panah.")}
      tab="diff"
      canvas={
        <Diff
          style={{ width: "100%", maxWidth: 480 }}
          position={position}
          onPositionChange={setPosition}
          before={<img src={art("#e4e7ee", "#8c94a3", SQUARE)} alt={t("Sebelum")} />}
          after={<img src={art("#ebf1fe", "#1b4dd8", CIRCLE)} alt={t("Sesudah")} />}
        />
      }
      code={`<Diff
  before={<img src="/sebelum.jpg" alt="Sebelum" />}
  after={<img src="/sesudah.jpg" alt="Sesudah" />}
  defaultPosition={50}
/>`}
    />
  );
}

// ---------------------------------------------------------------- Hover 3D card
export function Hover3DPage() {
  const t = useT();
  const [disabled, setDisabled] = useState(false);
  return (
    <Page
      crumb={t("Data Display")}
      title="Hover 3D card"
      desc={t("Kartu miring sedikit mengikuti kursor. Diam di layar sentuh dan saat pengguna mengurangi gerakan.")}
      tab="hover3d"
      toolbar={<Check label="disabled" checked={disabled} onChange={setDisabled} />}
      canvas={
        <Hover3DCard disabled={disabled}>
          <Card style={{ width: 280 }}>
            <CardHeader>
              <CardTitle>{t("Tiket acara")}</CardTitle>
              <CardDescription>{t("Arahkan kursor ke kartu ini.")}</CardDescription>
            </CardHeader>
            <CardContent>Baris A · 12</CardContent>
          </Card>
        </Hover3DCard>
      }
      code={`<Hover3DCard maxTilt={6}${disabled ? " disabled" : ""}>
  <Card>...</Card>
</Hover3DCard>`}
    />
  );
}

// ---------------------------------------------------------------- Hover Gallery
export function HoverGalleryPage() {
  const t = useT();
  const images = [
    { src: art("#ebf1fe", "#1b4dd8", CIRCLE), alt: t("Lingkaran biru") },
    { src: art("#d5f5f0", "#0f766e", SQUARE), alt: t("Persegi hijau") },
    { src: art("#f8f2da", "#a38219", TRIANGLE), alt: t("Segitiga kuning") },
    { src: art("#f7eaea", "#9b2c2c", STRIPES), alt: t("Garis merah") },
  ];
  return (
    <Page
      crumb={t("Data Display")}
      title="Hover Gallery"
      desc={t("Gerakkan kursor dari kiri ke kanan untuk melihat gambar lain. Bisa juga disentuh atau dipindah dengan tombol panah.")}
      tab="hovergallery"
      canvas={
        <div style={{ width: "100%", maxWidth: 360 }}>
          <HoverGallery images={images} />
        </div>
      }
      code={`<HoverGallery
  aspectRatio={4 / 3}
  images={[
    { src: "/depan.jpg", alt: "Tampak depan" },
    { src: "/samping.jpg", alt: "Tampak samping" },
  ]}
/>`}
    />
  );
}
