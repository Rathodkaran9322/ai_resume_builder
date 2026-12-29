export default function ResumePreview({ data }) {
  const skillList = data.skills
    ? data.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  return (
    <div className="bg-white text-dark p-4 border rounded shadow-sm resume-paper">
      <div className="border-bottom pb-2 mb-3">
        <h3 className="mb-1 fw-bold">{data.fullName || "Your Name"}</h3>
        <div className="text-secondary fw-semibold">
          {data.targetRole || "Target Role"}
        </div>
        {(data.email || data.phone) && (
          <div className="small text-muted mt-1">
            {[data.email, data.phone].filter(Boolean).join(" | ")}
          </div>
        )}
      </div>

      {data.summary && (
        <section className="mb-3">
          <h6 className="text-uppercase fw-bold border-bottom pb-1">Summary</h6>
          <p className="mb-0">{data.summary}</p>
        </section>
      )}

      {data.education && (
        <section className="mb-3">
          <h6 className="text-uppercase fw-bold border-bottom pb-1">
            Education
          </h6>
          <p className="mb-0">{data.education}</p>
        </section>
      )}

      {skillList.length > 0 && (
        <section className="mb-3">
          <h6 className="text-uppercase fw-bold border-bottom pb-1">Skills</h6>
          <p className="mb-0">{skillList.join(" • ")}</p>
        </section>
      )}

      {data.projects.length > 0 && (
        <section>
          <h6 className="text-uppercase fw-bold border-bottom pb-1">
            Projects
          </h6>
          {data.projects.map((proj, idx) => (
            <div key={idx} className="mb-2">
              <strong>{proj.name || "Project Title"}</strong>
              {proj.tech && <span className="text-muted"> | {proj.tech}</span>}
              {proj.bullets && (
                <ul className="mt-1 mb-0 ps-3">
                  {proj.bullets
                    .split("\n")
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line, i) => (
                      <li key={i}>{line.replace(/^[-•*]\s*/, "")}</li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}