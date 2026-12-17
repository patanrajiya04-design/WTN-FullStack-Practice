import { NavLink, Outlet, useNavigate, useParams } from "react-router-dom";
import { students } from "../data/students.js";

// DYNAMIC ROUTING (Exercise 2): the path "/students/:id" has a variable part. useParams() reads it.
function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();                 // NAVIGATION in code (Exercise 3)
  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return (
      <div className="notice error">
        No student with id <strong>{id}</strong>.{" "}
        <button className="secondary" onClick={() => navigate("/students")}>Back to the list</button>
      </div>
    );
  }
  const index = students.indexOf(student);
  const previous = students[index - 1];
  const next = students[index + 1];

  return (
    <section className="card">
      <h2>{student.name}</h2>
      <p className="muted">Route parameter id = <code>{id}</code></p>
      <nav className="row" style={{ marginBottom: 12 }}>
        <NavLink to={`/students/${id}`} end className="badge">Info</NavLink>
        <NavLink to={`/students/${id}/marks`} className="badge">Marks</NavLink>
      </nav>
      <Outlet context={student} />
      <div className="row" style={{ marginTop: 16 }}>
        <button className="secondary" disabled={!previous} onClick={() => navigate(`/students/${previous.id}`)}>Previous</button>
        <button className="secondary" disabled={!next} onClick={() => navigate(`/students/${next.id}`)}>Next</button>
        <button className="secondary" onClick={() => navigate(-1)}>Go back</button>
      </div>
    </section>
  );
}
export default StudentProfile;
