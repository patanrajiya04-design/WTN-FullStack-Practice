import { useState } from "react";
import * as api from "../api/api.js";
import { useAuth } from "../auth/AuthContext.jsx";
import Notice from "../components/Notice.jsx";
import { useLoad } from "./useLoad.js";

const EMPTY = { title: "", credits: "3", faculty: "" };

export default function Courses() {
  const { user } = useAuth();
  const courses = useLoad(api.listCourses);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const admin = user.role === "ADMIN";

  async function add(e) {
    e.preventDefault();
    setError(""); setMessage("");
    const credits = Number(form.credits);
    if (!form.title.trim()) { setError("Course title cannot be empty"); return; }
    if (!Number.isInteger(credits) || credits < 1 || credits > 10) { setError("Credits must be between 1 and 10"); return; }
    try {
      const saved = await api.createCourse({ title: form.title.trim(), credits, faculty: form.faculty.trim() });
      setMessage(`Course "${saved.title}" added.`);
      setForm(EMPTY);
      courses.reload();
    } catch (err) { setError(err.message); }
  }

  async function remove(c) {
    if (!window.confirm(`Delete the course "${c.title}"?`)) return;
    setError(""); setMessage("");
    try { await api.deleteCourse(c.courseId); setMessage(`"${c.title}" was deleted.`); courses.reload(); }
    catch (err) { setError(err.message); }
  }

  return (
    <section>
      <h1>Courses</h1>
      <Notice error={error || courses.error} message={message} />
      {admin && (
        <form className="panel inline" onSubmit={add} noValidate>
          <label>Title<input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></label>
          <label>Credits<input type="number" min="1" max="10" value={form.credits} onChange={(e) => setForm({ ...form, credits: e.target.value })} /></label>
          <label>Faculty<input value={form.faculty} onChange={(e) => setForm({ ...form, faculty: e.target.value })} /></label>
          <button className="primary">Add course</button>
        </form>
      )}
      {courses.loading && <p className="muted">Loading...</p>}
      {courses.data && (
        <div className="cards">
          {courses.data.map((c) => (
            <article className="panel card" key={c.courseId}>
              <h3>{c.title}</h3>
              <p className="muted">{c.faculty || "Faculty to be announced"}</p>
              <p><span className="badge">{c.credits} credits</span></p>
              {admin && <button className="danger" onClick={() => remove(c)}>Delete</button>}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
