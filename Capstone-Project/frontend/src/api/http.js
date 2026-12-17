// The ONE place that sends requests. It adds the JWT to every call, so no page has to remember to.
// "/api" is forwarded by the Vite dev server to the Spring Boot API gateway (see vite.config.js).

export class ApiError extends Error {
  constructor(message, status, fieldErrors) {
    super(message);
    this.status = status;
    this.fieldErrors = fieldErrors || null;
  }
}

let token = null;                 // kept in memory while the page is open
let onUnauthorized = () => {};    // set by AuthContext: "the server says our token is no longer good"

export const setToken = (value) => { token = value; };
export const setUnauthorizedHandler = (fn) => { onUnauthorized = fn; };

export async function request(path, { method = "GET", body } = {}) {
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`/api${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    throw new ApiError("Cannot reach the server. Is the backend running?", 0);
  }
  if (response.status === 204) return null;

  const text = await response.text();
  let data = null;
  if (text) { try { data = JSON.parse(text); } catch { data = null; } }

  if (!response.ok) {
    // 401 on a call that carried a token = the token expired or is invalid -> log the user out
    if (response.status === 401 && token) onUnauthorized();
    const message = data?.message
      || (response.status === 401 ? "Please log in again."
        : response.status === 403 ? "You are not allowed to do this."
        : [502, 504].includes(response.status) ? "Cannot reach the backend. Is the API gateway running on port 8080?"
        : response.status === 503 ? "A service is starting or unavailable. Please try again in a moment."
        : `Request failed (${response.status})`);
    throw new ApiError(message, response.status, data?.fieldErrors);
  }
  return data;
}
