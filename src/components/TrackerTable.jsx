import { useMemo, useState } from "react";

const STATUS = ["Applied", "Interview", "Offer", "Rejected"];

const STATUS_CLASS = {
  Applied: "status-applied",
  Interview: "status-interview",
  Offer: "status-offer",
  Rejected: "status-rejected",
};

function getCtc(job = {}) {
  return job.ctc || job.package || job.salary || "-";
}

export default function TrackerTable({
  jobs = [],
  onAddJob,
  onStatusChange,
  onDeleteJob,
}) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [ctc, setCtc] = useState("");
  const [appliedDate, setAppliedDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [submitting, setSubmitting] = useState(false);

  const stats = useMemo(() => {
    const list = Array.isArray(jobs) ? jobs : [];
    return {
      total: list.length,
      applied: list.filter((j) => (j.status || "Applied") === "Applied").length,
      interview: list.filter((j) => j.status === "Interview").length,
      offer: list.filter((j) => j.status === "Offer").length,
    };
  }, [jobs]);

  const submit = async (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    try {
      setSubmitting(true);
      const cleanCtc = ctc.trim();
      await onAddJob?.({
        company: company.trim(),
        role: role.trim(),
        ctc: cleanCtc,
        package: cleanCtc,
        appliedDate,
        status: "Applied",
      });
      setCompany("");
      setRole("");
      setCtc("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="card">
      <div className="card-head">
        <h2 className="card-title">Job Tracker</h2>
        <div className="tracker-stats">
          <span className="stat-chip stat-total">Total: {stats.total}</span>
          <span className="stat-chip stat-applied">Applied: {stats.applied}</span>
          <span className="stat-chip stat-interview">Interview: {stats.interview}</span>
          <span className="stat-chip stat-offer">Offer: {stats.offer}</span>
        </div>
      </div>

      <form className="tracker-form" onSubmit={submit}>
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company Name *"
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Job Role *"
        />
        <input
          value={ctc}
          onChange={(e) => setCtc(e.target.value)}
          placeholder="CTC (e.g. 6 LPA)"
        />
        <input
          type="date"
          value={appliedDate}
          onChange={(e) => setAppliedDate(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-primary tracker-submit"
          disabled={submitting}
        >
          {submitting ? "Adding..." : "+ Add Job"}
        </button>
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>CTC / Package</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {jobs.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ color: "#64748b" }}>
                  No jobs added yet.
                </td>
              </tr>
            ) : (
              jobs.map((job, idx) => {
                const id = job._id || job.id || idx;
                const status = job.status || "Applied";
                const statusClass = STATUS_CLASS[status] || STATUS_CLASS.Applied;

                return (
                  <tr key={id}>
                    <td>{job.company}</td>
                    <td>{job.role}</td>
                    <td>{getCtc(job)}</td>
                    <td>{job.appliedDate || "-"}</td>
                    <td>
                      <select
                        className={`status-select ${statusClass}`}
                        value={status}
                        onChange={(e) => onStatusChange?.(id, e.target.value)}
                      >
                        {STATUS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => onDeleteJob?.(id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}