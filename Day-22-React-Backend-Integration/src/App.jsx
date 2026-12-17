import { useCallback, useEffect, useState } from "react";
import * as api from "./api/studentApi.js";
import StudentForm from "./components/StudentForm.jsx";
import StudentTable from "./components/StudentTable.jsx";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);       // loading message while the list is fetched
  const [error, setError] = useState("");             // error message when something fails
  const [message, setMessage] = useState("");         // success message
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [serverErrors, setServerErrors] = useState({});

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setStudents(await api.listStudents());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  // Student Registration and Student Update
  const save = async (values) => {
    setSaving(true); setError(""); setMessage(""); setServerErrors({});
    try {
      if (editing) {
        await api.updateStudent(editing.studentId, values);
        setMessage(`Student ${values.studentName} was updated.`);
        setEditing(null);
      } else {
        const created = await api.createStudent(values);
        setMessage(`Student ${created.studentName} was registered with id ${created.studentId}.`);
      }
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      setServerErrors(e.fieldErrors || {});
      return false;
    } finally {
      setSaving(false);
    }
  };

  // Student Delete
  const remove = async (student) => {
    if (!window.confirm(`Delete ${student.studentName}?`)) return;
    setBusyId(student.studentId); setError(""); setMessage("");
    try {
      await api.deleteStudent(student.studentId);
      setMessage(`Student ${student.studentName} was deleted.`);
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  };

  // Student Search: the backend has no search endpoint, so we filter the loaded list in the browser
  const q = query.trim().toLowerCase();
  const visible = students.filter((s) =>
    [s.studentName, s.department, s.email].some((v) => v.toLowerCase().includes(q)));

  return (
    <div className="app">
      <header className="site">
        <h1>Student Management System</h1>
        <p>Day 22 - React connected to the Spring Boot microservices</p>
      </header>

      {message && <div className="notice success" role="status">{message}</div>}
      {error && <div className="notice error" role="alert">{error}</div>}

      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", alignItems: "start" }}>
        <StudentForm key={editing ? editing.studentId : "new"} initial={editing} onSubmit={save}
                     onCancel={() => { setEditing(null); setServerErrors({}); }} busy={saving} serverErrors={serverErrors} />
        <div>
          <h2>Students</h2>
          <input placeholder="Search by name, department or email" aria-label="Search students"
                 value={query} onChange={(e) => setQuery(e.target.value)} />
          <p className="muted">{loading ? "" : `${visible.length} of ${students.length} students`}</p>
          {loading && <div className="notice info" role="status">Loading students...</div>}
          {!loading && !error && <StudentTable students={visible} onEdit={(s) => { setEditing(s); setMessage(""); }} onDelete={remove} busyId={busyId} />}
          {!loading && error && <button className="secondary" style={{ marginTop: 10 }} onClick={load}>Try again</button>}
        </div>
      </div>
    </div>
  );
}
export default App;
