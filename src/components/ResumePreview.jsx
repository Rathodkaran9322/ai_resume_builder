function renderBlocks(items = []) {
  if (!Array.isArray(items) || !items.length) return null;
  return items.map((item, idx) => {
    if (typeof item === "string") {
      return (
        <p key={idx} style={{ margin: "4px 0" }}>
          {item}
        </p>
      );
    }
    const points = Array.isArray(item?.points) ? item.points : [];
    return (
      <div key={idx}>
        {item?.title && <div className="cv-project-title">{item.title}</div>}
        {points.length > 0 && (
          <ul className="cv-ul">
            {points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        )}
      </div>
    );
  });
}

export default function ResumePreview({ profile }) {
  const p = profile || {};
  const skills = Array.isArray(p.skills) ? p.skills : [];
  const education = Array.isArray(p.education) ? p.education : [];
  const certifications = Array.isArray(p.certifications) ? p.certifications : [];
  const additionalInfo = Array.isArray(p.additionalInfo) ? p.additionalInfo : [];

  const heading = p.fullName || p.name || (p.isDraft ? "NEW CV" : "KARAN RATHOD");

  return (
    <section className="card">
      <div className="cv-sheet">
        <div className="cv-top-ribbon" />

        <header className="cv-header">
          <h2 className="cv-name">{heading}</h2>
          {p.headline && <div className="cv-subtitle">{p.headline}</div>}
          <div className="cv-contact">
            {[p.phone && `Phone: ${p.phone}`, p.email && `Email: ${p.email}`]
              .filter(Boolean)
              .join("  |  ")}
            {p.location && (
              <>
                <br />
                {p.location}
              </>
            )}
            {(p.portfolio || p.github) && (
              <>
                <br />
                {[
                  p.portfolio && `Portfolio: ${p.portfolio}`,
                  p.github && `GitHub: ${p.github}`,
                ]
                  .filter(Boolean)
                  .join("  |  ")}
              </>
            )}
          </div>
        </header>

        <div className="cv-body">
          {p.summary && (
            <div className="cv-sec">
              <div className="cv-pill">Professional Summary</div>
              <div className="cv-sec-content">{p.summary}</div>
            </div>
          )}

          {skills.length > 0 && (
            <div className="cv-sec">
              <div className="cv-pill">Technical Skills</div>
              <div className="cv-sec-content">
                <ul className="cv-ul">
                  {skills.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {Array.isArray(p.projects) && p.projects.length > 0 && (
            <div className="cv-sec">
              <div className="cv-pill">Projects</div>
              <div className="cv-sec-content">{renderBlocks(p.projects)}</div>
            </div>
          )}

          {Array.isArray(p.experience) && p.experience.length > 0 && (
            <div className="cv-sec">
              <div className="cv-pill">Internship Experience</div>
              <div className="cv-sec-content">{renderBlocks(p.experience)}</div>
            </div>
          )}

          {education.length > 0 && (
            <div className="cv-sec">
              <div className="cv-pill">Education</div>
              <div className="cv-sec-content">
                <ul className="cv-ul">
                  {education.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {certifications.length > 0 && (
            <div className="cv-sec">
              <div className="cv-pill">Certifications</div>
              <div className="cv-sec-content">
                <ul className="cv-ul">
                  {certifications.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {additionalInfo.length > 0 && (
            <div className="cv-sec">
              <div className="cv-pill">Additional Information</div>
              <div className="cv-sec-content">
                <ul className="cv-ul">
                  {additionalInfo.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div className="cv-bottom-ribbon" />
      </div>
    </section>
  );
}