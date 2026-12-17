// A REUSABLE component: write it once, use it for every student.
function StudentCard({ student, onSelect, selected }) {
  return (
    <article
      className="card student-card"
      style={selected ? { outline: "2px solid #4f46e5" } : undefined}
    >
      <h3>{student.name}</h3>
      <p className="meta">ID {student.id} - {student.department}</p>
      <p><span className="badge">Marks: {student.marks}</span></p>
      <button className="secondary" onClick={() => onSelect(student)}>View details</button>
    </article>
  );
}
export default StudentCard;
