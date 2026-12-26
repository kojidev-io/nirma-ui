import { ExternalLink } from "lucide-react";
import { useT } from "../i18n";
import type { NavSection } from "./Shell";

const REPO = "https://github.com/kojidev-io/nirma-ui";
const NPM = "https://www.npmjs.com/package/@kojidev-io/nirma-ui";

function External({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children} <ExternalLink size={13} aria-hidden="true" />
    </a>
  );
}

/** Empat kolom di wadah tengah dan baris bawah terpisah. */
export function Footer({ sections, wordmark }: { sections: NavSection[]; wordmark?: boolean }) {
  const t = useT();
  const pages = (id: string) => sections.find((s) => s.id === id)!.groups.flatMap((g) => g.items);
  const column = (title: string, items: { id: string; name: string }[]) => (
    <div>
      <strong>{title}</strong>
      {items.map((item) => (
        <a key={item.id} href={`#/${item.id}`}>{item.name}</a>
      ))}
    </div>
  );
  return (
    <footer className="shell-footer">
      <div className="shell-footer-main">
        <a href="#/home" className="shell-brand">
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span>NirmaUI</span>
        </a>
        <div className="shell-footer-cols">
          {column("Design system", sections.map((s) => ({ id: s.overview, name: s.label })))}
          {column("Foundations", pages("foundations").slice(0, 6))}
          {column(t("Komponen"), pages("components").filter((p) => ["button", "input", "select", "table", "modal", "toast"].includes(p.id)))}
          <div>
            <strong>{t("Sumber lain")}</strong>
            <External href={REPO}>GitHub</External>
            <External href={NPM}>npm</External>
            <External href={`${REPO}/blob/main/packages/ui/CHANGELOG.md`}>{t("Changelog")}</External>
            <External href={`${REPO}/issues`}>{t("Laporkan masalah")}</External>
          </div>
        </div>
      </div>
      {wordmark && (
        <div className="shell-footer-bottom">
          <svg className="shell-wordmark" viewBox="0 0 1000 220" aria-hidden="true">
            <text x="0" y="188" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="240" fontWeight="800" letterSpacing="-10">NirmaUI</text>
          </svg>
        </div>
      )}
      <div className="shell-footer-bottom">
        <span>© {new Date().getFullYear()} kojidev-io</span>
        <span>@kojidev-io/nirma-ui v{__UI_VERSION__} · ISC</span>
      </div>
    </footer>
  );
}
