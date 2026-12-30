import { useEffect, useState } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import AiAssistant from "./components/AiAssistant";
import TrackerTable from "./components/TrackerTable";

const DEFAULT_RESUME = {
  fullName: "KARAN RATHOD",
  email: "karanrathod9322@gmail.com",
  phone: "+91 9322364562",
  location: "Gangaramwadi, Tq. Ambad, Dist. Jalna, Maharashtra - 431121",
  links: "Portfolio: rathodkaran9322.github.io | GitHub: rathodkaran9322",
  targetRole: "BCA Graduate | MCA SY Student | Programming",
  education:
    "Bachelor of Computer Applications (BCA) - Dr. Babasaheb Ambedkar Marathwada University (BAMU), Chhatrapati Sambhajinagar (Aurangabad)\nHSC - 54% | MSS College, Ambad | Passing Year: 2022\nSSC - 67.80% | MSS School, Chhinch khed | Passing Year: 2020",
  skills:
    "HTML, CSS, JavaScript, ReactJS, Bootstrap 5, C Language, GitHub, GitHub Pages, VS Code",
  summary:
    "Motivated and detail-oriented BCA graduate with strong foundational skills in web development and programming. Passionate about building responsive web applications, writing clean code, and contributing to dynamic technology teams while continuously growing professionally.",
  experience:
    "Grow Indigo Private Limited - Intern (Carbon Department) | Oct 17, 2024 - Dec 27, 2024\n- Contributed to operational processes within the Carbon department.\n- Demonstrated teamwork, dedication and problem-solving skills to meet target deadlines.",
  certifications:
    "MS-CIT\nCertification Course in Management and Soft Skills",
  additionalInfo:
    "Soft Skills: Communication, Logical Thinking, Problem Solving, Teamwork, Quick Learning, Adaptability\nLanguages Known: Marathi, Hindi, English",
  projects: [
    {
      name: "Trimurti Krushi Seva Kendra - Agriculture Website",
      tech: "HTML, CSS, JavaScript, Bootstrap, GitHub Pages",
      bullets:
        "Designed and deployed a responsive agriculture products and services website using HTML, CSS, JavaScript and Bootstrap.\nCreated sections for insecticides, herbicides, fungicides, biostimulants, fertilizers and agricultural guidance.\nAdded product / brand information and a contact enquiry form with responsive layouts.\nHosted and maintained the project using GitHub Pages.",
    },
    {
      name: "Karan Book Store - Online Book Store Website",
      tech: "HTML, CSS, JavaScript, ReactJS",
      bullets:
        "Developed a responsive online book store website using HTML, CSS, JavaScript and ReactJS.\nCreated book categories, book listing, search, book details and add-to-cart features using React components.\nDesigned clean and user-friendly UI for browsing books on desktop, tablet and mobile.\nUsed ReactJS for dynamic rendering, state management and reusable components.",
    },
    {
      name: "Karan Cake Shop - Bakery Website",
      tech: "HTML, CSS, Bootstrap, GitHub Pages",
      bullets:
        "Developed a responsive bakery website using HTML, CSS and Bootstrap.\nCreated About Us, Products, Services, Contact and footer sections with cake product showcase.\nDesigned layouts for desktop, tablet and mobile screen sizes.\nHosted the project on GitHub Pages.",
    },
  ],
};

const BLANK_RESUME = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  links: "",
  targetRole: "",
  education: "",
  skills: "",
  summary: "",
  experience: "",
  certifications: "",
  additionalInfo: "",
  projects: [{ name: "", tech: "", bullets: "" }],
};

const STORAGE_KEY = "resume_profiles_v1";

function loadInitialProfiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (Array.isArray(saved?.profiles) && saved.profiles.length > 0) {
      return {
        profiles: saved.profiles,
        activeId: saved.activeId || saved.profiles[0].id,
      };
    }
  } catch {
    // ignore corrupt storage
  }

  let legacyResume = DEFAULT_RESUME;
  try {
    const legacy = JSON.parse(localStorage.getItem("resume_data_v2") || "null");
    if (legacy && typeof legacy === "object") {
      legacyResume = { ...DEFAULT_RESUME, ...legacy };
    }
  } catch {
    // ignore
  }

  const initialProfile = {
    id: "karan-default",
    label: "KARAN RATHOD",
    data: legacyResume,
  };

  return { profiles: [initialProfile], activeId: initialProfile.id };
}

export default function App() {
  const [activeTab, setActiveTab] = useState("resume");
  const [aiMode, setAiMode] = useState("summary");
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [toast, setToast] = useState("");

  const [store, setStore] = useState(loadInitialProfiles);

  const [jobs, setJobs] = useState(() => {
    try {
      const saved = localStorage.getItem("job_tracker_v1");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? "" : prev));
    }, 2500);
  };

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }, [store]);

  useEffect(() => {
    localStorage.setItem("job_tracker_v1", JSON.stringify(jobs));
  }, [jobs]);

  const activeProfile =
    store.profiles.find((p) => p.id === store.activeId) || store.profiles[0];
  const resumeData = activeProfile.data;

  const updateActiveResume = (updater) => {
    setStore((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => {
        if (p.id !== prev.activeId) return p;
        const nextData =
          typeof updater === "function" ? updater(p.data) : updater;
        const nextLabel = nextData.fullName?.trim() || p.label || "New CV";
        return { ...p, label: nextLabel, data: nextData };
      }),
    }));
  };

  const handleNewBlankProfile = () => {
    const id = `cv-${Date.now()}`;
    const nextNumber = store.profiles.length + 1;
    const newProfile = {
      id,
      label: `New CV ${nextNumber}`,
      data: {
        ...BLANK_RESUME,
        projects: [{ name: "", tech: "", bullets: "" }],
      },
    };
    setStore((prev) => ({
      profiles: [...prev.profiles, newProfile],
      activeId: id,
    }));
    setActiveProjectIdx(0);
    setActiveTab("resume");
    showToast("New CV ready. Form madhe details bhara.");
  };

  const handleDeleteProfile = () => {
    if (store.profiles.length <= 1) {
      showToast("At least 1 CV profile garjeche ahe.");
      return;
    }
    const ok = window.confirm(
      `"${activeProfile.label}" ha CV delete karyacha ahe ka?`
    );
    if (!ok) return;

    setStore((prev) => {
      const remaining = prev.profiles.filter((p) => p.id !== prev.activeId);
      return {
        profiles: remaining,
        activeId: remaining[0].id,
      };
    });
    showToast("CV profile deleted.");
  };

  const handleFieldChange = (field, value) => {
    updateActiveResume((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddProject = () => {
    updateActiveResume((prev) => ({
      ...prev,
      projects: [...(prev.projects || []), { name: "", tech: "", bullets: "" }],
    }));
  };

  const handleRemoveProject = (idx) => {
    updateActiveResume((prev) => ({
      ...prev,
      projects: (prev.projects || []).filter((_, i) => i !== idx),
    }));
    showToast("Project removed.");
  };

  const handleProjectChange = (idx, field, value) => {
    updateActiveResume((prev) => ({
      ...prev,
      projects: (prev.projects || []).map((p, i) =>
        i === idx ? { ...p, [field]: value } : p
      ),
    }));
  };

  const handleResetResume = () => {
    const ok = window.confirm(
      "Active CV la KARAN RATHOD cha default data restore karyacha ahe ka?"
    );
    if (!ok) return;
    updateActiveResume(DEFAULT_RESUME);
    showToast("Default CV restored.");
  };

  const handleOpenAi = (mode, projectIdx = 0) => {
    setAiMode(mode);
    setActiveProjectIdx(projectIdx);
  };

  const handleApplySummary = (summaryText) => {
    updateActiveResume((prev) => ({ ...prev, summary: summaryText }));
    showToast("Summary applied to resume.");
  };

  const handleApplyBullets = (projectIdx, bulletsText) => {
    updateActiveResume((prev) => ({
      ...prev,
      projects: (prev.projects || []).map((p, i) =>
        i === projectIdx ? { ...p, bullets: bulletsText } : p
      ),
    }));
    showToast(`Project ${projectIdx + 1} bullets updated.`);
  };

  const handleAddJob = (job) => {
    setJobs((prev) => [{ id: Date.now(), ...job }, ...prev]);
    showToast(`Added ${job.company} to tracker.`);
  };

  const handleUpdateJobStatus = (id, status) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status } : j))
    );
    showToast(`Status updated to ${status}.`);
  };

  const handleDeleteJob = (id) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    showToast("Job application deleted.");
  };

  const handlePrintPdf = () => {
    setActiveTab("resume");
    setTimeout(() => window.print(), 120);
  };

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-md navbar-dark bg-dark px-3 no-print">
        <span className="navbar-brand fw-bold">
          AI Resume Builder & Job Tracker
        </span>
        <div className="d-flex flex-wrap align-items-center gap-2 ms-auto">
          <select
            className="form-select form-select-sm w-auto"
            aria-label="Select CV profile"
            value={activeProfile.id}
            onChange={(e) =>
              setStore((prev) => ({ ...prev, activeId: e.target.value }))
            }
          >
            {store.profiles.map((p) => (
              <option key={p.id} value={p.id}>
                CV: {p.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-sm btn-info text-dark fw-semibold"
            onClick={handleNewBlankProfile}
          >
            + New CV
          </button>

          {store.profiles.length > 1 && (
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={handleDeleteProfile}
            >
              Delete CV
            </button>
          )}

          <button
            type="button"
            className={`btn btn-sm ${
              activeTab === "resume" ? "btn-primary" : "btn-outline-light"
            }`}
            onClick={() => setActiveTab("resume")}
          >
            Resume Builder
          </button>
          <button
            type="button"
            className={`btn btn-sm ${
              activeTab === "tracker" ? "btn-primary" : "btn-outline-light"
            }`}
            onClick={() => setActiveTab("tracker")}
          >
            Job Tracker ({jobs.length})
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-warning"
            onClick={handleResetResume}
          >
            Reset CV
          </button>
          <button
            type="button"
            className="btn btn-sm btn-success"
            onClick={handlePrintPdf}
          >
            Download PDF
          </button>
        </div>
      </nav>

      {toast && (
        <div className="container-fluid px-3 pt-3 no-print">
          <div className="alert alert-info py-2 mb-0 small" role="status">
            {toast}
          </div>
        </div>
      )}

      <div className="container-fluid py-4">
        {activeTab === "resume" ? (
          <div className="row g-4">
            <div className="col-lg-6 no-print">
              <ResumeForm
                data={resumeData}
                onChange={handleFieldChange}
                onAddProject={handleAddProject}
                onRemoveProject={handleRemoveProject}
                onProjectChange={handleProjectChange}
                onOpenAi={handleOpenAi}
              />
              <div className="mt-4">
                <AiAssistant
                  resumeData={resumeData}
                  mode={aiMode}
                  setMode={setAiMode}
                  activeProjectIdx={activeProjectIdx}
                  onApplySummary={handleApplySummary}
                  onApplyBullets={handleApplyBullets}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <ResumePreview data={resumeData} />
            </div>
          </div>
        ) : (
          <TrackerTable
            jobs={jobs}
            onAddJob={handleAddJob}
            onUpdateStatus={handleUpdateJobStatus}
            onDeleteJob={handleDeleteJob}
          />
        )}
      </div>
    </div>
  );
}