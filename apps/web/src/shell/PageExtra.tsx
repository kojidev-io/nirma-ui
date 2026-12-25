import { Badge, Card, CardContent } from "@kojidev-io/nirma-ui";
import changelog from "../../../../packages/ui/CHANGELOG.md?raw";
import { useT } from "../i18n";
import { USAGE } from "../i18n/entries.usage";

/** Dibaca dari CHANGELOG.md paket, jadi tidak perlu ditulis ulang tiap rilis. */
const RELEASES = changelog
  .replace(/\r\n/g, "\n")
  .split(/^## /m)
  .slice(1)
  .map((block) => {
    const [version, ...body] = block.split("\n");
    const entries = body
      .join("\n")
      .split(/^- /m)
      .slice(1)
      .map((e) => e.replace(/^### .*$/gm, "").replace(/^[0-9a-f]{7}: /, "").replace(/`/g, "").replace(/\s+/g, " ").trim());
    return { version, entries };
  });

export function Usage({ id }: { id: string }) {
  const t = useT();
  const [use, avoid] = USAGE[id];
  return (
    <div className="usage-grid">
      {([[t("Pakai saat"), use, "success"], [t("Jangan pakai saat"), avoid, "danger"]] as const).map(([title, entry, variant]) => (
        <Card key={variant}>
          <CardContent>
            <Badge variant={variant}>{title}</Badge>
            <p>{t(entry[0])}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function Changelog({ name }: { name: string }) {
  const t = useT();
  // "Switch / Toggle" dan "Radio Button" di changelog ditulis sebagai satu kata PascalCase.
  const key = name.split(" / ")[0].replace(/\s+/g, "");
  const word = new RegExp(`\\b${key}\\b`);
  return (
    <div className="changelog">
      {!RELEASES.some((r) => r.entries.some((e) => word.test(e))) && (
        <p>{t("Belum ada catatan rilis yang menyebut {name}. Di bawah ini riwayat seluruh paket.", { name })}</p>
      )}
      {RELEASES.map((release) => (
        <div key={release.version}>
          <h3>{release.version}</h3>
          <ul>
            {release.entries.map((entry) => (
              <li key={entry}>
                {word.test(entry) && <Badge variant="primary">{name}</Badge>} {entry}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
