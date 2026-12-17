import { useState } from "react";

const EMPTY = { studentName: "", department: "", email: "" };
const DEPARTMENTS = ["CSE", "ECE", "IT", "MECH", "CIVIL"];

// Used for BOTH registration and update. "initial" decides which one it is.
function StudentForm({ initial, onSubmit, onCancel, busy, serverErrors }) {
  const [values, setValues] = useState(initial || EMPTY);
  const [errors, setErrors] = useState({});
  const editing = Boolean(initial);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    if (!values.studentName.trim()) found.studentName = "Student name cannot be empty";
    if (!values.department) found.department = "Department is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) found.email = "Enter a valid email address";
    setErrors(found);
    if (Object.keys(found).length) return;
    const ok = await onSubmit({ ...values, studentName: values.studentName.trim(), email: values.email.trim() });
    if (ok && !editing) setValues(EMPTY);
  };

  const shown = { ...serverErrors, ...errors };   // messages from the browser AND from the server
  return (
    <form className="card" onSubmit={submit} noValidate aria-label={editing ? "Update student" : "Register student"}>
      <h2>{editing ? `Update student #${initial.studentId}` : "Register a student"}</h2>
      <label htmlFor="studentName">Student name</label>
      <input id="studentName" name="studentName" value={values.studentName} onChange={change} />
      {shown.studentName && <div className="error" role="alert">{shown.studentName}</div>}
      <label htmlFor="department">Department</label>
      <select id="department" name="department" value={values.department} onChange={change}>
        <option value="">-- choose --</option>
        {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
      </select>
      {shown.department && <div className="error" role="alert">{shown.department}</div>}
      <label htmlFor="email">Email</label>
      <input id="email" name="email" value={values.email} onChange={change} />
      {shown.email && <div className="error" role="alert">{shown.email}</div>}
      <div className="row" style={{ marginTop: 16 }}>
        <button type="submit" disabled={busy}>{busy ? "Saving..." : editing ? "Save changes" : "Register"}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
export default StudentForm;
