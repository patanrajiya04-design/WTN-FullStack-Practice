// All HTTP calls live here, so the components never contain URLs.
// "/api" is forwarded by the Vite dev server to the Spring Boot API Gateway (see vite.config.js).
const BASE = "/api/students";

export class ApiError extends Error {
  constructor(message, status, fieldErrors) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors || null;
  }
}

async function request(url, options) {
  let response;
  try {
    response = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch {
    // fetch() only throws when the server cannot be reached at all
    throw new ApiError("Cannot reach the server. Is the backend running?", 0);
  }

  if (response.status === 204) return null;

  let body = null;
  const text = await response.text();
  if (text) {
    try { body = JSON.parse(text); } catch { body = null; }
  }

  if (!response.ok) {
    // our Spring Boot backend answers errors as { status, error, message, fieldErrors }
    // 502/504 come from the Vite proxy when the gateway is not running; 503 comes from the gateway or a service
    const message = body?.message || (
      [502, 504].includes(response.status) ? "Cannot reach the backend. Is the API gateway running on port 8080?"
      : response.status === 503 ? "The service is starting or unavailable. Please try again in a moment."
      : `Request failed (${response.status})`);
    throw new ApiError(message, response.status, body?.fieldErrors);
  }
  return body;
}

export const listStudents = () => request(BASE);
export const createStudent = (student) => request(BASE, { method: "POST", body: JSON.stringify(student) });
export const updateStudent = (id, student) => request(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(student) });
export const deleteStudent = (id) => request(`${BASE}/${id}`, { method: "DELETE" });
