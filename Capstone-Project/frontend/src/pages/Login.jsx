import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";
import Notice from "../components/Notice.jsx";

const DEMO = [
  ["admin", "admin123", "ADMIN"],
  ["faculty", "faculty123", "FACULTY"],
  ["rajiya", "rajiya123", "STUDENT"],
];

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!username.trim() || !password) { setError("Enter your username and password."); return; }
    setBusy(true);
    try {
      await login(username.trim(), password);
      navigate(location.state?.from || "/", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-wrap">
      <form className="panel login" onSubmit={submit} noValidate>
        <h1>Sign in</h1>
        <p className="muted">Use the account your college gave you.</p>
        <Notice error={error} />
        <label>Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
        </label>
        <label>Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        </label>
        <button className="primary" disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
        <div className="demo">
          <strong>Practice accounts</strong>
          {DEMO.map(([u, p, r]) => (
            <button type="button" key={u} className="chip" onClick={() => { setUsername(u); setPassword(p); }}>
              {r.toLowerCase()} <small>{u}</small>
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}
