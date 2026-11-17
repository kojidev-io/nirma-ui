import { PROPS_DOCS } from "../props-docs";

export function PropsTable({ tab }: { tab: string }) {
  const docs = PROPS_DOCS[tab];
  if (!docs) return null;

  return (
    <div className="section-block api-reference">
      <h2 className="section-heading">API Reference</h2>
      <p className="section-subheading">
        Seluruh props yang tersedia. Prop bertanda <span className="prop-required">*</span> wajib diisi.
      </p>
      {docs.map((doc) => {
        const [main, ...also] = doc.component.split(" / ");
        return (
          <div key={doc.component} className="api-block">
            <h3 className="api-component">
              <code>{`<${main} />`}</code>
              {also.length > 0 && <span className="api-also">{also.join(" / ")}</span>}
            </h3>
            {doc.note && <p className="api-note">{doc.note}</p>}
            {doc.props.length > 0 && (
              <div className="props-scroll">
                <table className="props-table">
                  <thead>
                    <tr>
                      <th>Prop</th>
                      <th>Type</th>
                      <th>Default</th>
                      <th>Deskripsi</th>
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
                          <span className="prop-default">{p.default ?? "—"}</span>
                        </td>
                        <td>{p.description}</td>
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
