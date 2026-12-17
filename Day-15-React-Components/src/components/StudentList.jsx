import StudentCard from "./StudentCard.jsx";

// Component COMPOSITION: StudentList is built from many StudentCard components.
function StudentList({ students, selectedId, onSelect }) {
  return (
    <section>
      <h2>Students ({students.length})</h2>
      <div className="grid">
        {students.map((s) => (
          <StudentCard key={s.id} student={s} selected={s.id === selectedId} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
export default StudentList;
