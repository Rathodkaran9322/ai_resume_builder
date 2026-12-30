export default function ResumePreview({ data }) {
  const skillList = data.skills
    ? data.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const toLines = (text) =>
    text
      ? text
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean)
      : [];

  const visibleProjects = (data.projects || []).filter(
    (p) => p?.name?.trim() || p?.tech?.trim() || p?.bullets?.trim()
  );

  const educationLines = toLines(data.education);
  const experienceLines = toLines(data.experience);
  const certLines = toLines(data.certifications);
  const extraLines = toLines(data.additionalInfo);

  const SectionHeader = ({ icon, title }) => (
    <div className="cv-section-wrap">
      <div className="cv-section-pill">
        <span className="cv-section-icon" aria-hidden="true">
          {icon}
        </span>
        <span>{title}</span>
      </div>
      <div className="cv-section-line" />
    </div>
  );

  return (
    <div className="bg-white text-dark border rounded shadow-sm resume-paper cv-sheet">
      <div className="cv-ribbon-top-left" />
      <div className="cv-ribbon-top-right" />

      <header className="cv-header">
        <h1 className="cv-name">{data.fullName || "YOUR NAME"}</h1>
        <div className="cv-role">
          {data.targetRole || "Target Role"}
        </div>
        <div className="cv-contact-row">
          {data.phone && <span>Phone: {data.phone}</span>}
          {data.email && <span>Email: {data.email}</span>}
        </div>
        {data.location && (
          <div className="cv-meta-line">{data.location}</div>
        )}
        {data.links && (
          <div className="cv-meta-line">{data.links}</div>
        )}
      </header>

      {data.summary && (
        <section className="cv-block">
          <SectionHeader icon="👤" title="Professional Summary" />
          <p className="cv-summary-text">{data.summary}</p>
        </section>
      )}

      {skillList.length > 0 && (
        <section className="cv-block">
          <SectionHeader icon="⚙" title="Technical Skills" />
          <p className="cv-summary-text">{skillList.join(" • ")}</p>
        </section>
      )}

      {visibleProjects.length > 0 && (
        <section className="cv-block">
          <SectionHeader icon="💼" title="Projects" />
          {visibleProjects.map((proj, idx) => (
            <div key={idx} className="cv-project-item">
              <div className="cv-project-banner">
                <span>{proj.name || "Project Title"}</span>
                {proj.tech && (
                  <span className="cv-project-tech"> | {proj.tech}</span>
                )}
              </div>
              {proj.bullets && (
                <ul className="cv-list">
                  {toLines(proj.bullets).map((line, i) => (
                    <li key={i}>{line.replace(/^[-•*]\s*/, "")}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {experienceLines.length > 0 && (
        <section className="cv-block">
          <SectionHeader icon="🏢" title="Internship Experience" />
          <ul className="cv-list">
            {experienceLines.map((line, i) => (
              <li key={i}>{line.replace(/^[-•*]\s*/, "")}</li>
            ))}
          </ul>
        </section>
      )}

      {educationLines.length > 0 && (
        <section className="cv-block">
          <SectionHeader icon="🎓" title="Education" />
          <ul className="cv-list">
            {educationLines.map((line, i) => (
              <li key={i}>{line.replace(/^[-•*]\s*/, "")}</li>
            ))}
          </ul>
        </section>
      )}

      {certLines.length > 0 && (
        <section className="cv-block">
          <SectionHeader icon="🏅" title="Certifications" />
          <ul className="cv-list">
            {certLines.map((line, i) => (
              <li key={i}>{line.replace(/^[-•*]\s*/, "")}</li>
            ))}
          </ul>
        </section>
      )}

      {extraLines.length > 0 && (
        <section className="cv-block mb-0">
          <SectionHeader icon="ℹ" title="Additional Information" />
          <ul className="cv-list">
            {extraLines.map((line, i) => (
              <li key={i}>{line.replace(/^[-•*]\s*/, "")}</li>
            ))}
          </ul>
        </section>
      )}

      <div className="cv-footer-bar">
        <div className="cv-footer-stripe" />
        <div className="cv-ribbon-bottom-right" />
      </div>
    </div>
  );
}