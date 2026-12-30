import { useMemo, useState } from "react";

const STATUS_OPTIONS = ["Applied", "OA", "Interview", "Offer", "Rejected"];

const STATUS_BADGE = {
  Applied: "secondary",
  OA: "info",
  Interview: "warning",
  Offer: "success",
  Rejected: "danger",
};

export default function TrackerTable({
  jobs,
  onAddJob,
  onUpdateStatus,
  onDeleteJob,
}) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [ctc, setCtc] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState("Applied");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const stats = useMemo(() => {
    const total = jobs.length;
    const interviews = jobs.filter((j) => j.status === "Interview").length;
    const offers = jobs.filter((j) => j.status === "Offer").length;
    const active = jobs.filter((j) =>
      ["Applied", "OA", "Interview"].includes(j.status)
    ).length;
    return { total, active, interviews, offers };
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((j) => {
      const matchesStatus =
        filterStatus === "All" || j.status === filterStatus;
      const matchesQuery =
        !q ||
        j.company.toLowerCase().includes(q) ||
        j.role.toLowerCase().includes(q) ||
        (j.ctc || "").toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [jobs, search, filterStatus]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) {
      setError("Company Name ani Job Role donhi bharne garjeche ahe.");
      return;
    }
    setError("");
    onAddJob({
      company: company.trim(),
      role: role.trim(),
      ctc: ctc.trim(),
      date,
      status,
    });
    setCompany("");
    setRole("");
    setCtc("");
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h5 className="card-title mb-0">Job Application Tracker</h5>
          <div className="d-flex flex-wrap gap-2">
            <span className="badge text-bg-dark">Total: {stats.total}</span>
            <span className="badge text-bg-primary">Active: {stats.active}</span>
            <span className="badge text-bg-warning">
              Interviews: {stats.interviews}
            </span>
            <span className="badge text-bg-success">Offers: {stats.offers}</span>
          </div>
        </div>

        <form className="row g-2 mb-3" onSubmit={handleSubmit}>
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Company Name *"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Job Role *"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <input
              className="form-control"
              placeholder="CTC (e.g. 6 LPA)"
              value={ctc}
              onChange={(e) => setCtc(e.target.value)}
            />
          </div>
          <div className="col-md-2">
            <input
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="col-md-2 d-grid">
            <button type="submit" className="btn btn-primary">
              + Add Job
            </button>
          </div>
        </form>

        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
            {error}
          </div>
        )}

        <div className="row g-2 mb-3">
          <div className="col-md-8">
            <input
              className="form-control form-control-sm"
              placeholder="Search by company, role, or CTC..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-select form-select-sm"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-bordered align-middle mb-0">
            <thead className="table-light">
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
              {filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    {jobs.length === 0
                      ? "Ajun job applications add kele nahit."
                      : "Filter/Search nusar konihi application sapadle nahi."}
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job) => (
                  <tr key={job.id}>
                    <td className="fw-semibold">{job.company}</td>
                    <td>{job.role}</td>
                    <td>{job.ctc || "-"}</td>
                    <td>{job.date}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <span
                          className={`badge text-bg-${
                            STATUS_BADGE[job.status] || "secondary"
                          }`}
                        >
                          {job.status}
                        </span>
                        <select
                          className="form-select form-select-sm"
                          value={job.status}
                          onChange={(e) =>
                            onUpdateStatus(job.id, e.target.value)
                          }
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDeleteJob(job.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}