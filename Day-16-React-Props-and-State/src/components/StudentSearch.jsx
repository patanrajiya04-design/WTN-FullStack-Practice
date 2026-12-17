import { useState } from "react";
import StudentCard from "./StudentCard.jsx";

function StudentSearch({ students }) {
  const [query, setQuery] = useState("");
  // the list is DERIVED from state; we never store the filtered list separately
  const q = query.trim().toLowerCase();
  const visible = students.filter(
    (s) => s.name.toLowerCase().includes(q) || s.department.toLowerCase().includes(q)
  );
  return (
    <section>
      <h2>Student search</h2>
      <input placeholder="Type a name or department, e.g. CSE" value={query}
             onChange={(e) => setQuery(e.target.value)} aria-label="Search students" />
      <p className="muted">{visible.length} of {students.length} students found</p>
      <div className="grid">
        {visible.map((s) => <StudentCard key={s.id} {...s} />)}
      </div>
    </section>
  );
}
export default StudentSearch;
