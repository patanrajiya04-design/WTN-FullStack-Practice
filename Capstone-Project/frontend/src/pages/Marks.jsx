import { useState } from "react";
import * as api from "../api/api.js";
import { isStaff, useAuth } from "../auth/AuthContext.jsx";
import Notice from "../components/Notice.jsx";
import { useLoad } from "./useLoad.js";

export default function Marks() {
  const { user } = useAuth();
  return (
    <section>
      <h1>Marks</h1>
      {isStaff(user) ? <StaffMarks /> : <OwnMarks studentId={user.studentId} />}
    </section>
  );
}

function OwnMarks({ studentId }) {
  const report = useLoad(() => api.report(studentId), [studentId]);
  return (
    <div className="panel">
      <Notice error={report.error} />
      {report.data && (
        <table>
          <thead><tr><th>Course</th><th>Score</th><th>Grade</th></tr></thead>
          <tbody>
            {report.data.results.length === 0 && <tr><td colSpan="3">No marks have been published yet.</td></tr>}
            {report.data.results.map((r) => (
              <tr key={r.courseId}><td>{r.courseTitle}</td><td>{r.score}</td><td><span className="grade">{r.grade}</span></td></tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function StaffMarks() {
  const marks = useLoad(api.listMarks);
  const students = useLoad(api.listStudents);
  const courses = useLoad(api.listCourses);
  const [form, setForm] = useState({ studentId: "", courseId: "", score: "" });
  const [edit, setEdit] = useState({});
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const nameOf = (id) => students.data?.find((s) => s.studentId === id)?.studentName || `Student ${id}`;
  const titleOf = (id) => courses.data?.find((c) => c.courseId === id)?.title || `Course ${id}`;

  async function add(e) {
    e.preventDefault();
    setError(""); setMessage("");
    const score = Number(form.score);
    if (!form.studentId || !form.courseId) { setError("Choose a student and a course."); return; }
    if (form.score === "" || Number.isNaN(score) || score < 0 || score > 100) { setError("Score must be between 0 and 100"); return; }
    try {
      await api.addMarks({ studentId: Number(form.studentId), courseId: Number(form.courseId), score });
      setMessage("Marks saved. The student will be notified through Kafka.");
      setForm({ studentId: "", courseId: "", score: "" });
      marks.reload();
    } catch (err) { setError(err.message); }
  }

  async function save(m) {
    const value = Number(edit[m.marksId]);
    setError(""); setMessage("");
    if (edit[m.marksId] === undefined || Number.isNaN(value) || value < 0 || value > 100) { setError("Score must be between 0 and 100"); return; }
    try {
      await api.updateScore(m.marksId, value);
      setMessage("Score updated.");
      setEdit({ ...edit, [m.marksId]: undefined });
      marks.reload();
    } catch (err) { setError(err.message); }
  }

  return (
    <>
      <Notice error={error || marks.error} message={message} />
      <form className="panel inline" onSubmit={add} noValidate>
        <label>Student
          <select value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })}>
            <option value="">Choose...</option>
            {students.data?.map((s) => <option key={s.studentId} value={s.studentId}>{s.studentName}</option>)}
          </select>
        </label>
        <label>Course
          <select value={form.courseId} onChange={(e) => setForm({ ...form, courseId: e.target.value })}>
            <option value="">Choose...</option>
            {courses.data?.map((c) => <option key={c.courseId} value={c.courseId}>{c.title}</option>)}
          </select>
        </label>
        <label>Score (0-100)
          <input type="number" min="0" max="100" step="0.5" value={form.score} onChange={(e) => setForm({ ...form, score: e.target.value })} />
        </label>
        <button className="primary">Save marks</button>
      </form>
      {marks.loading && <p className="muted">Loading...</p>}
      {marks.data && (
        <div className="panel scroll">
          <table>
            <thead><tr><th>Student</th><th>Course</th><th>Score</th><th>Grade</th><th>Change score</th></tr></thead>
            <tbody>
              {marks.data.length === 0 && <tr><td colSpan="5">No marks entered yet.</td></tr>}
              {marks.data.map((m) => (
                <tr key={m.marksId}>
                  <td>{nameOf(m.studentId)}</td><td>{titleOf(m.courseId)}</td><td>{m.score}</td>
                  <td><span className="grade">{m.grade}</span></td>
                  <td className="row">
                    <input className="narrow" type="number" min="0" max="100" aria-label={`New score for marks ${m.marksId}`}
                           value={edit[m.marksId] ?? ""} onChange={(e) => setEdit({ ...edit, [m.marksId]: e.target.value })} />
                    <button className="ghost" onClick={() => save(m)}>Update</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
