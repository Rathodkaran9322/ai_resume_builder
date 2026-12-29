export default function ResumeForm({ data, onChange, onOpenAi }) {
  const updateField = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  const updateProject = (index, field, value) => {
    const updated = data.projects.map((proj, i) =>
      i === index ? { ...proj, [field]: value } : proj
    );
    onChange({ ...data, projects: updated });
  };

  const addProject = () => {
    onChange({
      ...data,
      projects: [...data.projects, { name: "", tech: "", bullets: "" }],
    });
  };

  const removeProject = (index) => {
    const updated = data.projects.filter((_, i) => i !== index);
    onChange({ ...data, projects: updated });
  };

  return (
    <div className="card p-3 shadow-sm">
      <h5 className="mb-3">Resume Details</h5>

      <div className="mb-2">
        <label className="form-label mb-1">Full Name</label>
        <input
          className="form-control"
          value={data.fullName}
          onChange={(e) => updateField("fullName", e.target.value)}
          placeholder="Karan Rathod"
        />
      </div>

      <div className="row g-2 mb-2">
        <div className="col-md-6">
          <label className="form-label mb-1">Email</label>
          <input
            className="form-control"
            value={data.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="name@email.com"
          />
        </div>
        <div className="col-md-6">
          <label className="form-label mb-1">Phone</label>
          <input
            className="form-control"
            value={data.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+91 9876543210"
          />
        </div>
      </div>

      <div className="mb-2">
        <label className="form-label mb-1">Target Role</label>
        <input
          className="form-control"
          value={data.targetRole}
          onChange={(e) => updateField("targetRole", e.target.value)}
          placeholder="Full Stack Developer"
        />
      </div>

      <div className="mb-2">
        <label className="form-label mb-1">Education</label>
        <input
          className="form-control"
          value={data.education}
          onChange={(e) => updateField("education", e.target.value)}
          placeholder="MCA - DBATU, Lonere"
        />
      </div>

      <div className="mb-2">
        <label className="form-label mb-1">Skills (comma separated)</label>
        <input
          className="form-control"
          value={data.skills}
          onChange={(e) => updateField("skills", e.target.value)}
          placeholder="React, JavaScript, Node.js, MongoDB, SQL"
        />
      </div>

      <div className="mb-3">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <label className="form-label mb-0">Professional Summary</label>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={() => onOpenAi("summary")}
          >
            AI Generate
          </button>
        </div>
        <textarea
          className="form-control"
          rows={3}
          value={data.summary}
          onChange={(e) => updateField("summary", e.target.value)}
        />
      </div>

      <div className="d-flex justify-content-between align-items-center mb-2">
        <h6 className="mb-0">Projects</h6>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          onClick={addProject}
        >
          + Add Project
        </button>
      </div>

      {data.projects.map((proj, idx) => (
        <div key={idx} className="border rounded p-2 mb-2 bg-light">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <small className="fw-bold">Project {idx + 1}</small>
            {data.projects.length > 1 && (
              <button
                type="button"
                className="btn btn-sm btn-link text-danger p-0"
                onClick={() => removeProject(idx)}
              >
                Remove
              </button>
            )}
          </div>
          <input
            className="form-control mb-2"
            value={proj.name}
            onChange={(e) => updateProject(idx, "name", e.target.value)}
            placeholder="Project Title"
          />
          <input
            className="form-control mb-2"
            value={proj.tech}
            onChange={(e) => updateProject(idx, "tech", e.target.value)}
            placeholder="Tech Stack (e.g. React, Node.js, MySQL)"
          />
          <textarea
            className="form-control mb-2"
            rows={2}
            value={proj.bullets}
            onChange={(e) => updateProject(idx, "bullets", e.target.value)}
            placeholder="Key features / impact (one per line)"
          />
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={() => onOpenAi("bullets", idx)}
          >
            AI Improve Bullets
          </button>
        </div>
      ))}
    </div>
  );
}