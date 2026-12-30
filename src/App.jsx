import { useEffect, useState } from "react";
import "./App.css";
import { resumesApi, jobsApi } from "./services/api";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import TrackerTable from "./components/TrackerTable";

const KARAN_CV_PRESET = {
  profileId: "karan-cv-1",
  isDraft: false,
  fullName: "KARAN RATHOD",
  name: "KARAN RATHOD",
  headline: "BCA Graduate  |  MCA SY Student  |  Programming",
  role: "Full Stack Developer",
  phone: "+91 9322364562",
  email: "karanrathod9322@gmail.com",
  location: "Gangaramwadi, Tq. Ambad, Dist. Jalna, Maharashtra - 431121",
  portfolio: "rathodkaran9322.github.io",
  github: "rathodkaran9322",
  summary:
    "Motivated and detail-oriented BCA graduate with strong foundational skills in web development and programming. Passionate about building responsive web applications, writing clean code, and contributing to dynamic technology teams while continuously growing professionally.",
  skills: [
    "Web Technologies: HTML, CSS, JavaScript, ReactJS, Bootstrap 5",
    "Programming Languages: C Language, JavaScript, ReactJS",
    "Tools & Platforms: GitHub, GitHub Pages, VS Code",
  ],
  projects: [
    {
      title: "Trimurti Krushi Seva Kendra - Agriculture Website",
      points: [
        "Designed and deployed a responsive agriculture products and services website using HTML, CSS, JavaScript and Bootstrap.",
        "Created sections for insecticides, herbicides, fungicides, biostimulants, fertilizers and agricultural guidance.",
        "Added product / brand information and a contact enquiry form with responsive layouts.",
        "Hosted and maintained the project using GitHub Pages.",
      ],
    },
    {
      title: "Karan Book Store - Online Book Store Website",
      points: [
        "Developed a responsive online book store website using HTML, CSS, JavaScript and ReactJS.",
        "Created book categories, book listing, search, book details and add-to-cart features using React components.",
        "Designed clean and user-friendly UI for browsing books on desktop, tablet and mobile.",
        "Used ReactJS for dynamic rendering, state management and reusable components.",
      ],
    },
    {
      title: "Karan Cake Shop - Bakery Website",
      points: [
        "Developed a responsive bakery website using HTML, CSS and Bootstrap.",
        "Created About Us, Products, Services, Contact and footer sections with cake product showcase.",
        "Designed layouts for desktop, tablet and mobile screen sizes.",
        "Hosted the project on GitHub Pages.",
      ],
    },
  ],
  experience: [
    {
      title:
        "Grow Indigo Private Limited - Intern (Carbon Department)  Oct 17, 2024 - Dec 27, 2024",
      points: [
        "Contributed to operational processes within the Carbon department.",
        "Demonstrated teamwork, dedication and problem-solving skills to meet target deadlines.",
      ],
    },
  ],
  education: [
    "Bachelor of Computer Applications (BCA) - Dr. Babasaheb Ambedkar Marathwada University (BAMU), Chhatrapati Sambhajinagar (Aurangabad)",
    "HSC - 54% | MSS College, Ambad | Passing Year: 2022",
    "SSC - 67.80% | MSS School, Chhinch khed | Passing Year: 2020",
  ],
  certifications: [
    "MS-CIT",
    "Certification Course in Management and Soft Skills",
  ],
  additionalInfo: [
    "Soft Skills: Communication, Logical Thinking, Problem Solving, Teamwork, Quick Learning, Adaptability",
    "Languages Known: Marathi, Hindi, English",
  ],
};

function normalizeCvs(raw) {
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray(raw?.profiles)
      ? raw.profiles
      : Array.isArray(raw?.data)
        ? raw.data
        : [];
  return list.map((item, i) => ({
    ...KARAN_CV_PRESET,
    ...(item || {}),
    isDraft: false,
    profileId: item?.profileId || `karan-cv-${i + 1}`,
    fullName: item?.fullName || item?.name || KARAN_CV_PRESET.fullName,
  }));
}

function normalizeJobs(raw) {
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray(raw?.jobs)
      ? raw.jobs
      : Array.isArray(raw?.data)
        ? raw.data
        : [];
  return list.map((j) => ({
    ...j,
    ctc: j?.ctc || j?.package || j?.salary || "",
    status: j?.status || "Applied",
  }));
}

export default function App() {
  const [tab, setTab] = useState("builder");
  const [cvs, setCvs] = useState([KARAN_CV_PRESET]);
  const [activeCvId, setActiveCvId] = useState(KARAN_CV_PRESET.profileId);
  const [jobs, setJobs] = useState([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const activeCv =
    cvs.find((c) => c.profileId === activeCvId) || cvs[0] || KARAN_CV_PRESET;

  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(""), 3000);
    return () => clearTimeout(t);
  }, [msg]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [resumesData, jobsData] = await Promise.all([
          resumesApi.getAll(),
          jobsApi.getAll(),
        ]);
        if (!active) return;
        const list = normalizeCvs(resumesData);
        if (list.length) {
          setCvs(list);
          setActiveCvId(list[0].profileId);
        }
        setJobs(normalizeJobs(jobsData));
      } catch (e) {
        if (active) setErrMsg(e.message || "Backend load error");
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleAddNewCv = () => {
    setErrMsg("");
    let n = cvs.length + 1;
    let id = `cv-${n}`;
    const used = new Set(cvs.map((c) => c.profileId));
    while (used.has(id)) {
      n += 1;
      id = `cv-${n}`;
    }
    const blankCv = {
      profileId: id,
      isDraft: true,
      fullName: "",
      name: "",
      headline: "",
      phone: "",
      email: "",
      location: "",
      portfolio: "",
      github: "",
      summary: "",
      skills: [],
      projects: [],
      experience: [],
      education: [],
      certifications: [],
      additionalInfo: [],
    };
    setCvs((prev) => [...prev, blankCv]);
    setActiveCvId(id);
    setMsg(`New CV "${id}" blank tayar zala.`);
  };

  const handleLiveChange = (updatedDraft) => {
    setCvs((prev) =>
      prev.map((c) => (c.profileId === updatedDraft.profileId ? updatedDraft : c))
    );
  };

  const handleDeleteCv = async () => {
    const id = activeCv.profileId || activeCvId;
    try {
      setSaving(true);
      setErrMsg("");
      if (!activeCv?.isDraft) {
        await resumesApi.remove(id).catch(() => {});
      }
      setCvs((prev) => {
        const rest = prev.filter((c) => c.profileId !== id);
        if (!rest.length) {
          setActiveCvId(KARAN_CV_PRESET.profileId);
          return [KARAN_CV_PRESET];
        }
        setActiveCvId(rest[0].profileId);
        return rest;
      });
      setMsg(`CV "${id}" delete zala.`);
    } catch (e) {
      setErrMsg(e.message || "Failed to delete CV");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCv = async (payload) => {
    try {
      setSaving(true);
      setErrMsg("");
      const id = payload.profileId || activeCvId;
      const savedRaw = await resumesApi.upsert(id, { ...payload, profileId: id });
      const saved = normalizeCvs([savedRaw])[0] || {
        ...payload,
        profileId: id,
        isDraft: false,
      };
      setCvs((prev) => {
        const exists = prev.some((c) => c.profileId === id);
        return exists
          ? prev.map((c) => (c.profileId === id ? saved : c))
          : [...prev, saved];
      });
      setActiveCvId(id);
      setMsg(`CV "${id}" save zala.`);
    } catch (e) {
      setErrMsg(e.message || "Failed to save CV");
    } finally {
      setSaving(false);
    }
  };

  const handleAddJob = async (job) => {
    try {
      setErrMsg("");
      const created = await jobsApi.create(job);
      const merged = {
        ...job,
        ...(created || {}),
        ctc: created?.ctc || created?.package || created?.salary || job.ctc || "",
        status: created?.status || job.status || "Applied",
      };
      setJobs((prev) => [merged, ...prev]);
      setMsg(`Job "${merged.company}" add zala.`);
    } catch (e) {
      setErrMsg(e.message || "Failed to add job");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      setErrMsg("");
      const updated = await jobsApi.updateStatus(id, status);
      setJobs((prev) =>
        prev.map((j) =>
          j._id === id || j.id === id
            ? { ...j, ...(updated || {}), status: updated?.status || status }
            : j
        )
      );
    } catch (e) {
      setErrMsg(e.message || "Failed to update status");
    }
  };

  const handleDeleteJob = async (id) => {
    try {
      setErrMsg("");
      await jobsApi.remove(id);
      setJobs((prev) => prev.filter((j) => j._id !== id && j.id !== id));
      setMsg("Job delete zala.");
    } catch (e) {
      setErrMsg(e.message || "Failed to delete job");
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar no-print">
        <h1>AI Resume Builder & Job Tracker</h1>
        <div className="topbar-right">
          <button
            type="button"
            className={`tab-btn ${tab === "builder" ? "active" : ""}`}
            onClick={() => setTab("builder")}
          >
            Resume Builder
          </button>
          <button
            type="button"
            className={`tab-btn ${tab === "tracker" ? "active" : ""}`}
            onClick={() => setTab("tracker")}
          >
            Job Tracker ({jobs.length})
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => window.print()}
          >
            Download PDF
          </button>
        </div>
      </header>

      {errMsg && <div className="banner err">{errMsg}</div>}
      {msg && <div className="banner ok">{msg}</div>}

      {tab === "builder" ? (
        <>
          <div className="cv-toolbar no-print">
            <div className="cv-toolbar-left">
              <label htmlFor="cvSelect" style={{ margin: 0 }}>
                Select CV:
              </label>
              <select
                id="cvSelect"
                style={{ width: 240 }}
                value={activeCvId}
                onChange={(e) => setActiveCvId(e.target.value)}
              >
                {cvs.map((c) => (
                  <option key={c.profileId} value={c.profileId}>
                    {c.fullName || c.profileId}
                  </option>
                ))}
              </select>
            </div>

            <div className="cv-toolbar-actions">
              <button
                type="button"
                className="btn btn-primary"
                disabled={saving}
                onClick={handleAddNewCv}
              >
                Add New CV
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={saving}
                onClick={handleDeleteCv}
              >
                Delete CV
              </button>
            </div>
          </div>

          <main className="builder-grid">
            <ResumeForm
              profile={activeCv}
              onLiveChange={handleLiveChange}
              onSave={handleSaveCv}
              saving={saving}
            />
            <ResumePreview profile={activeCv} />
          </main>
        </>
      ) : (
        <TrackerTable
          jobs={jobs}
          onAddJob={handleAddJob}
          onStatusChange={handleStatusChange}
          onDeleteJob={handleDeleteJob}
        />
      )}
    </div>
  );
}