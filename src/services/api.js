const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Request failed: ${res.status}`);
  }

  return res.json();
}

export const resumesApi = {
  getAll: () => request("/api/resumes"),
  upsert: (profileId, data) =>
    request(`/api/resumes/${encodeURIComponent(profileId)}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  remove: (profileId) =>
    request(`/api/resumes/${encodeURIComponent(profileId)}`, {
      method: "DELETE",
    }),
};

export const jobsApi = {
  getAll: () => request("/api/jobs"),
  create: (data) =>
    request("/api/jobs", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateStatus: (id, status) =>
    request(`/api/jobs/${encodeURIComponent(id)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  remove: (id) =>
    request(`/api/jobs/${encodeURIComponent(id)}`, {
      method: "DELETE",
    }),
};