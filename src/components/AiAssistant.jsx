import { useState } from "react";

export default function AiAssistant({
  mode,
  resumeData,
  projectIndex,
  onApply,
}) {
  const [jobDesc, setJobDesc] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [atsResult, setAtsResult] = useState(null);

  const handleGenerate = () => {
    setAtsResult(null);

    if (mode === "summary") {
      const skills = resumeData.skills || "React, JavaScript, SQL";
      const role = resumeData.targetRole || "Software Developer";
      setSuggestion(
        `Motivated ${role} skilled in ${skills}. Experienced in building responsive full-stack web applications with clean UI and reliable database integration. Seeking a fresher opportunity to contribute to real-world software products.`
      );
      return;
    }

    if (mode === "bullets") {
      const proj =
        projectIndex !== null ? resumeData.projects[projectIndex] : null;
      const title = proj?.name || "this web application";
      const tech = proj?.tech || "React and Node.js";
      setSuggestion(
        `- Designed and developed ${title} using ${tech} with responsive UI components.\n- Implemented structured state management and data persistence for seamless user experience.\n- Improved workflow speed and code maintainability through modular component architecture.`
      );
      return;
    }

    if (mode === "ats") {
      const resumeText =
        `${resumeData.targetRole} ${resumeData.skills} ${resumeData.summary} ${resumeData.projects
          .map((p) => `${p.name} ${p.tech} ${p.bullets}`)
          .join(" ")}`.toLowerCase();

      const jdKeywords = [
        ...new Set(
          jobDesc
            .toLowerCase()
            .match(/\b(react|javascript|html|css|node|express|mongodb|mysql|sql|git|github|bootstrap|tailwind|api|rest|java|python)\b/g) || []
        ),
      ];

      if (jdKeywords.length === 0) {
        setSuggestion(
          "Job Description madhe common tech keywords (React, SQL, Node, etc.) sapadle nahit. Purna JD paste kar."
        );
        return;
      }

      const matched = jdKeywords.filter((k) => resumeText.includes(k));
      const missing = jdKeywords.filter((k) => !resumeText.includes(k));
      const score = Math.round((matched.length / jdKeywords.length) * 100);

      setAtsResult({ score, matched, missing });
      setSuggestion("");
    }
  };

  return (
    <div className="card p-3 shadow-sm border-primary">
      <h6 className="mb-2 text-primary fw-bold">
        AI Assistant —{" "}
        {mode === "summary"
          ? "Summary Generator"
          : mode === "bullets"
          ? "Bullet Enhancer"
          : "ATS Keyword Match"}
      </h6>

      <textarea
        className="form-control mb-2"
        rows={3}
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
        placeholder="Paste Job Description here (required for ATS Match)"
      />

      <div className="d-flex gap-2 mb-2">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={handleGenerate}
        >
          Generate
        </button>
        {suggestion && mode !== "ats" && (
          <button
            type="button"
            className="btn btn-success btn-sm"
            onClick={() => onApply(suggestion)}
          >
            Apply to Resume
          </button>
        )}
      </div>

      {suggestion && (
        <pre
          className="bg-light p-2 rounded small mb-0 border"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {suggestion}
        </pre>
      )}

      {atsResult && (
        <div className="bg-light p-2 rounded border small">
          <div className="fw-bold mb-1">ATS Match Score: {atsResult.score}%</div>
          <div>
            <span className="text-success fw-semibold">Matched: </span>
            {atsResult.matched.length > 0
              ? atsResult.matched.join(", ")
              : "None"}
          </div>
          <div>
            <span className="text-danger fw-semibold">Missing: </span>
            {atsResult.missing.length > 0
              ? atsResult.missing.join(", ")
              : "All matched!"}
          </div>
        </div>
      )}
    </div>
  );
}