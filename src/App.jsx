import { useEffect, useState } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import AiAssistant from "./components/AiAssistant";
import TrackerTable from "./components/TrackerTable";

const DEFAULT_RESUME = {
  fullName: "Karan Rathod",
  email: "karan@example.com",
  phone: "+91 9876543210",
  targetRole: "Full Stack Developer",
  education: "MCA (2nd Year) - DBATU, Lonere",
  skills: "HTML, CSS, Bootstrap, JavaScript, React, Node.js, MySQL, MongoDB, Git",
  summary:
    "Passionate Full Stack Developer focused on building clean, responsive web applications using React and modern JavaScript.",
  projects: [
    {
      name: "AI-Powered Resume Builder & Job Tracker",
      tech: "React, Bootstrap, Node.js, MongoDB",
      bullets:
        "Built live A4 resume preview with instant PDF export.\nAdded job application tracking dashboard with status management.",
    },
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState("builder");
  const [aiMode, setAiMode] = useState("summary");
  const [activeProjectIdx, setActiveProjectIdx] = useState(null);

  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem("resume_data_v1");
    return saved ? JSON.parse(saved) : DEFAULT_RESUME;
  });

  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("jobs_data_v1");
    return saved ? JSON.parse(saved) : [];
  });

  const [newJob, setNewJob] = useState({
    company: "",
    role: "",
    ctc: "",
    appliedDate: new Date().toISOString().slice(0, 10),
    status: "Applied",
  });

  useEffect(() => {
    localStorage.setItem("resume_data_v1", JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem("jobs_data_v1", JSON.stringify(jobs));
  }, [jobs]);

  const handleOpenAi = (mode, projectIdx = null) => {
    setAiMode(mode);
    setActiveProjectIdx(projectIdx);
  };

  const handleApplyAi = (text) => {
    if (aiMode === "summary") {
      setResumeData((prev) => ({ ...prev, summary: text }));
    } else if (aiMode === "bullets" && activeProjectIdx !== null) {
      setResumeData((prev) => ({
        ...prev,
        projects: prev.projects.map((p, i) =>
          i === activeProjectIdx ? { ...p, bullets: text } : p
        ),
      }));
    }
  };

  const handleAddJob = (e) => {
    e.preventDefault();
    if (!newJob.company.trim() || !newJob.role.trim()) return;
    setJobs((prev) => [{ ...newJob, id: Date.now() }, ...prev]);
    setNewJob({
      company: "",
      role: "",
      ctc: "",
      appliedDate: new Date().toISOString().slice(0, 10),
      status: "Applied",
    });
  };

  const handleStatusChange = (id, status) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status } : j)));
  };

  const handleDeleteJob = (id) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  return (
    <div className="container-fluid py-3">
      {/* Header */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 px-2 no-print">
        <h4 className="fw-bold mb-0">AI Resume Builder & Job Tracker</h4>
        <div className="d-flex gap-2 mt-2 mt-sm-0">
          <button
            className={`btn btn-sm ${
              activeTab === "builder" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setActiveTab("builder")}
          >
            Resume Builder
          </button>
          <button
            className={`btn btn-sm ${
              activeTab === "tracker" ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setActiveTab("tracker")}
          >
            Job Tracker ({jobs.length})
          </button>
          {activeTab === "builder" && (
            <button
              className="btn btn-sm btn-success"
              onClick={() => window.print()}
            >
              Download PDF
            </button>
          )}
        </div>
      </div>

      {/* Builder Tab */}
      {activeTab === "builder" ? (
        <div className="row g-3 px-1">
          <div className="col-lg-5 no-print">
            <ResumeForm
              data={resumeData}
              onChange={setResumeData}
              onOpenAi={handleOpenAi}
            />
            <div className="mt-3">
              <div className="btn-group btn-group-sm mb-2 w-100">
                <button
                  className={`btn ${
                    aiMode === "summary" ? "btn-primary" : "btn-outline-primary"
                  }`}
                  onClick={() => handleOpenAi("summary")}
                >
                  Summary AI
                </button>
                <button
                  className={`btn ${
                    aiMode === "bullets" ? "btn-primary" : "btn-outline-primary"
                  }`}
                  onClick={() => handleOpenAi("bullets", 0)}
                >
                  Bullets AI
                </button>
                <button
                  className={`btn ${
                    aiMode === "ats" ? "btn-primary" : "btn-outline-primary"
                  }`}
                  onClick={() => handleOpenAi("ats")}
                >
                  ATS Match
                </button>
              </div>
              <AiAssistant
                mode={aiMode}
                resumeData={resumeData}
                projectIndex={activeProjectIdx}
                onApply={handleApplyAi}
              />
            </div>
          </div>

          <div className="col-lg-7 print-area">
            <ResumePreview data={resumeData} />
          </div>
        </div>
      ) : (
        /* Job Tracker Tab */
        <div className="px-2 no-print">
          <form
            className="card p-3 shadow-sm mb-3"
            onSubmit={handleAddJob}
          >
            <h6 className="mb-2 fw-bold">Add Job Application</h6>
            <div className="row g-2">
              <div className="col-md-3">
                <input
                  className="form-control"
                  placeholder="Company Name *"
                  value={newJob.company}
                  onChange={(e) =>
                    setNewJob({ ...newJob, company: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  className="form-control"
                  placeholder="Job Role *"
                  value={newJob.role}
                  onChange={(e) =>
                    setNewJob({ ...newJob, role: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  className="form-control"
                  placeholder="CTC (e.g. 6 LPA)"
                  value={newJob.ctc}
                  onChange={(e) =>
                    setNewJob({ ...newJob, ctc: e.target.value })
                  }
                />
              </div>
              <div className="col-md-2">
                <input
                  type="date"
                  className="form-control"
                  value={newJob.appliedDate}
                  onChange={(e) =>
                    setNewJob({ ...newJob, appliedDate: e.target.value })
                  }
                />
              </div>
              <div className="col-md-2">
                <button type="submit" className="btn btn-primary w-100">
                  + Add Job
                </button>
              </div>
            </div>
          </form>

          <TrackerTable
            jobs={jobs}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteJob}
          />
        </div>
      )}
    </div>
  );
}