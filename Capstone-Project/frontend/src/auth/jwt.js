// Reads the PAYLOAD of a JWT (the middle part) so the screen knows the role and when the token ends.
// This is NOT a security check: anyone can read a payload. The servers verify the signature on every request.
export function decodeToken(token) {
  try {
    const part = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(atob(part).split("").map((c) => "%" + c.charCodeAt(0).toString(16).padStart(2, "0")).join(""));
    const p = JSON.parse(json);
    return { username: p.sub, role: p.role, studentId: p.studentId ?? null, expiresAt: p.exp * 1000 };
  } catch {
    return null;
  }
}
