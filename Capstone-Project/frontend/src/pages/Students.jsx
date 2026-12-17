import { useState } from "react";
import * as api from "../api/api.js";
import { useAuth } from "../auth/AuthContext.jsx";
import Notice from "../components/Notice.jsx";
import { useLoad } from "./useLoad.js";

export default function Students() {
  const { user } = useAuth();
  const students = useLoad(api.listStudents);
  const courses = useLoad(api.listCourses);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pick, setPick] = useState({});
  const admin = user.role === "ADMIN";

  async function remove(s) {
    if (!window.confirm(`Delete ${s.studentName}? This cannot be undone.`)) return;
    setError(""); setMessage("");
    try { await api.deleteStudent(s.studentId); setMessage(`${s.studentName} was deleted.`); students.reload(); }
    catch (err) { setError(err.message); }
  }

  async function enrol(s) {
    const courseId = pick[s.studentId];
    if (!courseId) { setError("Choose a course first."); return; }
    setError(""); setMessage("");
    try { await api.enroll(s.studentId, courseId); setMessage(`${s.studentName} was enrolled.`); students.reload(); }
    catch (err) { setError(err.message); }
  }

  return (
    <section>
      <h1>Students</h1>
      <Notice error={error || students.error} message={message} />
      {students.loading && <p className="muted">Loading...</p>}
      {students.data && (
        <div className="panel scroll">
          <table>
            <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Courses</th><th>Enrol</th>{admin && <th />}</tr></thead>
            <tbody>
              {students.data.length === 0 && <tr><td colSpan="7">No students yet.</td></tr>}
              {students.data.map((s) => (
                <tr key={s.studentId}>
                  <td>{s.studentId}</td><td>{s.studentName}</td><td>{s.department}</td><td>{s.email}</td>
                  <td>{s.courseIds?.length ?? 0}</td>
                  <td className="row">
                    <select aria-label={`Course for ${s.studentName}`} value={pick[s.studentId] || ""}
                            onChange={(e) => setPick({ ...pick, [s.studentId]: e.target.value })}>
                      <option value="">Course...</option>
                      {courses.data?.map((c) => <option key={c.courseId} value={c.courseId}>{c.title}</option>)}
                    </select>
                    <button className="ghost" onClick={() => enrol(s)}>Add</button>
                  </td>
                  {admin && <td><button className="danger" onClick={() => remove(s)}>Delete</button></td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
