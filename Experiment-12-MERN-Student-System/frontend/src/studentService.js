const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) }
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || `Request failed with status ${response.status}`);
  return body;
}

export const getStudents = () => request("/api/students");
export const addStudent = (student) => request("/api/students", { method: "POST", body: JSON.stringify(student) });
export const updateStudent = (id, student) => request(`/api/students/${id}`, { method: "PUT", body: JSON.stringify(student) });
export const deleteStudent = (id) => request(`/api/students/${id}`, { method: "DELETE" });
