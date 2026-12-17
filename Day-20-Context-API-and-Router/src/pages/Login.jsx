import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate(location.state?.from || "/dashboard", { replace: true });   // back to the page we wanted
    } else {
      setError("Wrong username or password");
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit} style={{ maxWidth: 420 }}>
      <h2>Login</h2>
      {location.state?.from && <p className="notice info">Please login to open <strong>{location.state.from}</strong></p>}
      <label htmlFor="username">Username</label>
      <input id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <label htmlFor="password">Password</label>
      <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {error && <p className="error" role="alert">{error}</p>}
      <p className="muted">Practice users: <code>rajiya / rajiya123</code> or <code>admin / admin123</code></p>
      <button type="submit">Login</button>
    </form>
  );
}
export default Login;
