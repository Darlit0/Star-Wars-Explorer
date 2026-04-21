import { useNavigate } from "react-router";

export interface DetailField {
  label: string;
  value: string | number | undefined;
  format?: (value: any) => string;
  colSpan?: number;
}

export interface DetailSection {
  title: string;
  fields: DetailField[];
}

interface DetailViewProps {
  title: string;
  backPath: string;
  sections: DetailSection[];
}

export default function DetailView({ title, backPath, sections }: DetailViewProps) {
  const navigate = useNavigate();

  return (
    <main style={{ padding: "8px" }}>
      <div className="window">
        <div className="title-bar">
          <div className="title-bar-content">
            <span className="title-bar-text">{title}</span>
          </div>
          <div className="title-bar-controls">
            <button aria-label="Minimize" onClick={() => navigate(backPath)}></button>
          </div>
        </div>

        <div className="window-body" style={{ padding: "8px" }}>
          <button className="btn" onClick={() => navigate(backPath)} style={{ marginBottom: "8px" }}>
            ← Retour
          </button>

          {sections.map((section, idx) => (
            <fieldset key={idx} style={{ marginBottom: "12px", padding: "8px" }}>
              {section.title && (
                <legend style={{ fontWeight: "bold", color: "#000080" }}>{section.title}</legend>
              )}
              <div style={{ marginTop: "8px" }}>
                {section.fields.map((field, fieldIdx) => {
                  const displayValue = field.format
                    ? field.format(field.value)
                    : field.value !== undefined && field.value !== null
                      ? String(field.value)
                      : "Inconnu(e)";

                  return (
                    <div key={fieldIdx} style={{ marginBottom: "6px" }}>
                      <label style={{ display: "block", fontWeight: "bold", fontSize: "12px", marginBottom: "2px" }}>
                        {field.label}
                      </label>
                      <div
                        style={{
                          padding: "4px",
                          border: "2px inset #dfdfdf",
                          backgroundColor: "#ffffff",
                          fontSize: "14px",
                          fontFamily: "MS Sans Serif, Arial, sans-serif",
                          color: "#000000",
                          minHeight: "20px",
                        }}
                      >
                        {displayValue}
                      </div>
                    </div>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </div>
    </main>
  );
}
