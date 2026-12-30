import { useEffect, useState } from "react";

const KARAN_CV_DEFAULT = {
  profileId: "karan-cv-1",
  fullName: "KARAN RATHOD",
  headline: "BCA Graduate  |  MCA SY Student  |  Programming",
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

function formatBlocks(blocks) {
  if (!Array.isArray(blocks)) return "";
  return blocks
    .map((b) => {
      if (typeof b === "string") return b;
      const pts = Array.isArray(b?.points) ? b.points.join("\n") : "";
      return `${b?.title || ""}\n${pts}`.trim();
    })
    .join("\n\n");
}

function parseBlocks(text) {
  return String(text || "")
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const lines = chunk
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      return {
        title: lines[0] || "Project",
        points: lines.slice(1),
      };
    });
}

function buildAiSummary(formState) {
  const name = (formState.fullName || "").trim() || "Candidate";
  const headline = (formState.headline || "").trim() || "Software Developer";
  const skills = (formState.skillsText || "")
    .split("\n")
    .map((s) => s.replace(/^[^:]+:\s*/, "").trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(", ");
  const firstProject = (formState.projectsText || "")
    .split(/\n\s*\n/)[0]
    ?.split("\n")[0]
    ?.trim();

  const projectPart = firstProject
    ? ` Experienced in building projects like ${firstProject}.`
    : "";

  return `${name} is a motivated ${headline} skilled in ${
    skills || "modern web technologies"
  }.${projectPart} Focused on clean UI, reliable data handling, and continuous learning.`;
}

function hasAnyContent(p = {}) {
  return Boolean(
    p &&
      (p.fullName ||
        p.name ||
        p.headline ||
        p.phone ||
        p.email ||
        p.summary ||
        (Array.isArray(p.skills) && p.skills.length) ||
        (Array.isArray(p.projects) && p.projects.length) ||
        (Array.isArray(p.education) && p.education.length))
  );
}

function toForm(p = {}) {
  const source = p?.isDraft ? p : hasAnyContent(p) ? p : KARAN_CV_DEFAULT;
  return {
    profileId: source.profileId || "cv-new",
    fullName: source.fullName || source.name || "",
    headline: source.headline || "",
    phone: source.phone || "",
    email: source.email || "",
    location: source.location || "",
    portfolio: source.portfolio || "",
    github: source.github || "",
    summary: source.summary || "",
    skillsText: Array.isArray(source.skills)
      ? source.skills.join("\n")
      : source.skills || "",
    projectsText: formatBlocks(source.projects),
    experienceText: formatBlocks(source.experience),
    educationText: Array.isArray(source.education)
      ? source.education.join("\n")
      : source.education || "",
    certificationsText: Array.isArray(source.certifications)
      ? source.certifications.join("\n")
      : source.certifications || "",
    additionalText: Array.isArray(source.additionalInfo)
      ? source.additionalInfo.join("\n")
      : source.additionalInfo || "",
  };
}

export default function ResumeForm({ profile, onSave, onLiveChange, saving = false }) {
  const [form, setForm] = useState(() => toForm(profile));
  const [summaryEditedManually, setSummaryEditedManually] = useState(false);

  useEffect(() => {
    setForm(toForm(profile));
    setSummaryEditedManually(false);
  }, [profile?.profileId, profile?.isDraft]);

  const emitLive = (nextForm) => {
    onLiveChange?.({
      ...profile,
      profileId: nextForm.profileId,
      fullName: nextForm.fullName,
      name: nextForm.fullName,
      headline: nextForm.headline,
      phone: nextForm.phone,
      email: nextForm.email,
      location: nextForm.location,
      portfolio: nextForm.portfolio,
      github: nextForm.github,
      summary: nextForm.summary,
      skills: nextForm.skillsText.split("\n").map((s) => s.trim()).filter(Boolean),
      projects: parseBlocks(nextForm.projectsText),
      experience: parseBlocks(nextForm.experienceText),
      education: nextForm.educationText.split("\n").map((s) => s.trim()).filter(Boolean),
      certifications: nextForm.certificationsText.split("\n").map((s) => s.trim()).filter(Boolean),
      additionalInfo: nextForm.additionalText.split("\n").map((s) => s.trim()).filter(Boolean),
    });
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    if (name === "summary") {
      setSummaryEditedManually(true);
    }

    setForm((prev) => {
      const next = { ...prev, [name]: value };
      const shouldAutoAi =
        !summaryEditedManually &&
        (name === "fullName" ||
          name === "headline" ||
          name === "skillsText" ||
          name === "projectsText") &&
        (next.fullName.trim() || next.skillsText.trim());

      if (shouldAutoAi) {
        next.summary = buildAiSummary(next);
      }
      emitLive(next);
      return next;
    });
  };

  const handleAiGenerate = () => {
    setSummaryEditedManually(false);
    setForm((prev) => {
      const next = { ...prev, summary: buildAiSummary(prev) };
      emitLive(next);
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = form.fullName.trim() || "Untitled CV";
    await onSave?.({
      profileId: (form.profileId || "cv-new").trim(),
      isDraft: false,
      fullName: cleanName,
      name: cleanName,
      headline: form.headline.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      location: form.location.trim(),
      portfolio: form.portfolio.trim(),
      github: form.github.trim(),
      summary: form.summary.trim(),
      skills: form.skillsText.split("\n").map((s) => s.trim()).filter(Boolean),
      projects: parseBlocks(form.projectsText),
      experience: parseBlocks(form.experienceText),
      education: form.educationText.split("\n").map((s) => s.trim()).filter(Boolean),
      certifications: form.certificationsText.split("\n").map((s) => s.trim()).filter(Boolean),
      additionalInfo: form.additionalText.split("\n").map((s) => s.trim()).filter(Boolean),
    });
  };

  return (
    <section className="card">
      <div className="card-head">
        <h2 className="card-title">Resume Details</h2>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              const presetForm = toForm(KARAN_CV_DEFAULT);
              setSummaryEditedManually(false);
              setForm(presetForm);
              emitLive(presetForm);
            }}
          >
            Fill My CV
          </button>
          <button type="submit" form="cvForm" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save CV"}
          </button>
        </div>
      </div>

      <form id="cvForm" onSubmit={handleSubmit} style={{ display: "grid", gap: 10 }}>
        <div className="grid-2">
          <div>
            <label htmlFor="fullName">Full Name</label>
            <input id="fullName" name="fullName" value={form.fullName} onChange={onChange} placeholder="Enter full name" />
          </div>
          <div>
            <label htmlFor="headline">Headline</label>
            <input id="headline" name="headline" value={form.headline} onChange={onChange} placeholder="e.g. Full Stack Developer" />
          </div>
        </div>

        <div className="grid-2">
          <div>
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" value={form.phone} onChange={onChange} placeholder="+91 ..." />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" value={form.email} onChange={onChange} placeholder="name@example.com" />
          </div>
        </div>

        <div>
          <label htmlFor="location">Address / Location</label>
          <input id="location" name="location" value={form.location} onChange={onChange} placeholder="City, State" />
        </div>

        <div className="grid-2">
          <div>
            <label htmlFor="portfolio">Portfolio</label>
            <input id="portfolio" name="portfolio" value={form.portfolio} onChange={onChange} placeholder="portfolio link" />
          </div>
          <div>
            <label htmlFor="github">GitHub</label>
            <input id="github" name="github" value={form.github} onChange={onChange} placeholder="github username" />
          </div>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <label htmlFor="summary" style={{ margin: 0 }}>Professional Summary (Auto AI)</label>
            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: "4px 10px", fontSize: "0.78rem" }}
              onClick={handleAiGenerate}
            >
              + AI Generate
            </button>
          </div>
          <textarea id="summary" name="summary" rows={3} value={form.summary} onChange={onChange} />
        </div>

        <div>
          <label htmlFor="skillsText">Technical Skills (one line per category)</label>
          <textarea id="skillsText" name="skillsText" rows={3} value={form.skillsText} onChange={onChange} />
        </div>

        <div>
          <label htmlFor="projectsText">Projects (blank line between projects)</label>
          <textarea id="projectsText" name="projectsText" rows={6} value={form.projectsText} onChange={onChange} />
        </div>

        <div>
          <label htmlFor="experienceText">Internship Experience</label>
          <textarea id="experienceText" name="experienceText" rows={3} value={form.experienceText} onChange={onChange} />
        </div>

        <div>
          <label htmlFor="educationText">Education</label>
          <textarea id="educationText" name="educationText" rows={3} value={form.educationText} onChange={onChange} />
        </div>

        <div>
          <label htmlFor="certificationsText">Certifications</label>
          <textarea id="certificationsText" name="certificationsText" rows={3} value={form.certificationsText} onChange={onChange} />
        </div>

        <div>
          <label htmlFor="additionalText">Additional Information</label>
          <textarea id="additionalText" name="additionalText" rows={3} value={form.additionalText} onChange={onChange} />
        </div>
      </form>
    </section>
  );
}