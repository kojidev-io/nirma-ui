import { PROPS_DOCS } from "../props-docs";
import { useT } from "../i18n";

/** Default berupa string ber-kutip ("Cari...") diterjemahkan isinya; sisanya (angka, boolean) apa adanya. */
function translateDefault(value: string, t: (s: string) => string): string {
  const m = /^"(.*)"$/.exec(value);
  if (m) {
    const out = t(m[1]);
    return out === m[1] ? t(value) : `"${out}"`;
  }
  return t(value);
}

export function PropsTable({ tab }: { tab: string }) {
  const t = useT();
  const docs = PROPS_DOCS[tab];
  if (!docs) return null;

  return (
    <div className="section-block api-reference">
      <h2 className="section-heading">{t("API Reference")}</h2>
      <p className="section-subheading">
        {t("Seluruh props yang tersedia. Prop bertanda")} <span className="prop-required">*</span> {t("wajib diisi.")}
      </p>
      {docs.map((doc) => {
        const [main, ...also] = doc.component.split(" / ");
        return (
          <div key={doc.component} className="api-block">
            <h3 className="api-component">
              <code>{`<${main} />`}</code>
              {also.length > 0 && <span className="api-also">{also.join(" / ")}</span>}
            </h3>
            {doc.note && <p className="api-note">{t(doc.note)}</p>}
            {doc.props.length > 0 && (
              <div className="props-scroll">
                <table className="props-table">
                  <thead>
                    <tr>
                      <th>{t("Prop")}</th>
                      <th>{t("Type")}</th>
                      <th>{t("Default")}</th>
                      <th>{t("Deskripsi")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doc.props.map((p) => (
                      <tr key={p.name}>
                        <td>
                          <span className="prop-name">{p.name}</span>
                          {p.required && <span className="prop-required">*</span>}
                        </td>
                        <td>
                          <span className="prop-type">{p.type}</span>
                        </td>
                        <td>
                          <span className="prop-default">{p.default ? translateDefault(p.default, t) : "—"}</span>
                        </td>
                        <td>{t(p.description)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
