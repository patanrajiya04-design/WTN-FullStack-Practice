import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Home() {
  const { user } = useAuth();
  return (
    <section className="card">
      <h2>Home</h2>
      <p>{user ? `Welcome back, ${user.name}.` : "Welcome! You are not logged in."}</p>
      <p>Try the <Link to="/dashboard">Student Dashboard</Link>. It is a protected page.</p>
    </section>
  );
}
export default Home;
