import { useState } from "react";
import * as api from "../api/api.js";
import Notice from "../components/Notice.jsx";

const EMPTY = { studentName: "", department: "", email: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterStudent() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  function validate() {
    const e = {};
    if (form.studentName.trim().length < 2) e.studentName = "Name needs at least 2 characters";
    if (!form.department.trim()) e.department = "Department is required";
    if (!EMAIL.test(form.email)) e.email = "Enter a valid email address";
    return e;
  }

  async function submit(ev) {
    ev.preventDefault();
    setError(""); setMessage("");
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;
    setBusy(true);
    try {
      const saved = await api.createStudent({ ...form, studentName: form.studentName.trim(), department: form.department.trim() });
      setMessage(`Registered ${saved.studentName} with id ${saved.studentId}.`);
      setForm(EMPTY);
    } catch (err) {
      setError(err.message);
      if (err.fieldErrors) setErrors(err.fieldErrors);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <h1>Register a student</h1>
      <form className="panel form" onSubmit={submit} noValidate>
        <Notice error={error} message={message} />
        <label>Full name
          <input value={form.studentName} onChange={set("studentName")} />
          {errors.studentName && <span className="field-error">{errors.studentName}</span>}
        </label>
        <label>Department
          <input value={form.department} onChange={set("department")} />
          {errors.department && <span className="field-error">{errors.department}</span>}
        </label>
        <label>Email
          <input type="email" value={form.email} onChange={set("email")} />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </label>
        <button className="primary" disabled={busy}>{busy ? "Saving..." : "Register"}</button>
      </form>
    </section>
  );
}
