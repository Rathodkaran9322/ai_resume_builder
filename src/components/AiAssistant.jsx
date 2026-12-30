import { useState } from "react";

export default function AiAssistant({ profile }) {
  const safe = profile || {};
  const [jobDesc, setJobDesc] = useState("");
  const [output, setOutput] = useState("");

  const handleGenerateSummary = () => {
    const name = safe.fullName || safe.name || "Candidate";
    const role = safe.role || "Software Developer";
    const skills = Array.isArray(safe.skills) ? safe.skills.slice(0, 5).join(", ") : "";
    setOutput(
      `${name} is a motivated ${role} experienced in ${skills || "modern web technologies"}, focused on building clean, scalable applications.`
    );
  };

  const handleKeywordCheck = () => {
    const skills = Array.isArray(safe.skills)
      ? safe.skills.map((s) => String(s).toLowerCase())
      : [];
    const jdWords = jobDesc
      .toLowerCase()
      .split(/[^a-z0-9+#.]+/)
      .filter((w) => w.length >= 3);

    const common = ["react", "node", "express", "mongodb", "javascript", "sql", "git", "api"];
    const matched = common.filter((k) => jdWords.includes(k) && skills.some((s) => s.includes(k)));
    const missing = common.filter((k) => jdWords.includes(k) && !skills.some((s) => s.includes(k)));

    setOutput(
      `Matched: ${matched.join(", ") || "None"} | Missing from JD: ${missing.join(", ") || "None"}`
    );
  };

  return (
    <section className="card no-print">
      <h2 className="card-title">AI Resume Assistant</h2>

      <div className="form-grid">
        <textarea
          rows={3}
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
          placeholder="Paste Job Description to check ATS keywords..."
        />

        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={handleGenerateSummary}>
            Draft Summary
          </button>
          <button type="button" className="btn btn-primary" onClick={handleKeywordCheck}>
            Check ATS Match
          </button>
        </div>

        {output && (
          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #cbd5e1",
              borderRadius: 10,
              padding: 12,
              fontSize: "0.9rem",
            }}
          >
            {output}
          </div>
        )}
      </div>
    </section>
  );
}