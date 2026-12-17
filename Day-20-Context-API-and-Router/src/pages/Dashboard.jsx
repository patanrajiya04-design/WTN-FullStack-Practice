import { useAuth } from "../context/AuthContext.jsx";
import { useStudents } from "../context/StudentContext.jsx";

function Dashboard() {
  const { user } = useAuth();
  const { students } = useStudents();
  const average = students.reduce((sum, s) => sum + s.marks, 0) / students.length;
  const passed = students.filter((s) => s.marks >= 40).length;
  return (
    <section>
      <h2>Student Dashboard</h2>
      <p>Logged in as <strong>{user.name}</strong> <span className="badge">{user.role}</span></p>
      <div className="grid">
        <div className="card"><p className="muted">Students</p><p className="big">{students.length}</p></div>
        <div className="card"><p className="muted">Average marks</p><p className="big">{average.toFixed(1)}</p></div>
        <div className="card"><p className="muted">Passed</p><p className="big">{passed}</p></div>
      </div>
    </section>
  );
}
export default Dashboard;
