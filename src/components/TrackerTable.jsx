const STATUS_OPTIONS = ["Applied", "OA", "Interview", "Offer", "Rejected"];

export default function TrackerTable({ jobs, onStatusChange, onDelete }) {
  return (
    <div className="table-responsive card p-2 shadow-sm">
      <table className="table table-hover align-middle mb-0">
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
          {jobs.length === 0 ? (
            <tr>
              <td colSpan={6} className="text-center text-muted py-4">
                Ajun job applications add kele nahit.
              </td>
            </tr>
          ) : (
            jobs.map((job) => (
              <tr key={job.id}>
                <td className="fw-semibold">{job.company}</td>
                <td>{job.role}</td>
                <td>{job.ctc || "-"}</td>
                <td>{job.appliedDate || "-"}</td>
                <td>
                  <select
                    className="form-select form-select-sm"
                    value={job.status}
                    onChange={(e) => onStatusChange(job.id, e.target.value)}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onDelete(job.id)}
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
  );
}