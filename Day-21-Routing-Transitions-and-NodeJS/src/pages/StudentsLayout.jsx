import { NavLink, Outlet } from "react-router-dom";
import { students } from "../data/students.js";

// NESTED ROUTING (Exercise 1): this component is the PARENT route.
// The child route (a profile or the "pick a student" message) is drawn at <Outlet />.
function StudentsLayout() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(150px, 220px) minmax(0, 1fr)", gap: 18 }}>
      <aside className="card">
        <h3 style={{ marginTop: 0 }}>Students</h3>
        <nav style={{ display: "grid", gap: 6 }}>
          {students.map((s) => (
            <NavLink key={s.id} to={`/students/${s.id}`} className="btn secondary" style={{ textDecoration: "none", background: "#e2e8f0", color: "#0f172a" }}>
              {s.name}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main style={{ overflowX: "auto" }}><Outlet /></main>
    </div>
  );
}
export default StudentsLayout;
