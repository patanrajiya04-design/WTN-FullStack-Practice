import { useStudents } from "../context/StudentContext.jsx";

function Student() {
  const { students } = useStudents();           // read from the Context
  return (
    <section>
      <h2>Students</h2>
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Marks</th></tr></thead>
        <tbody>
          {students.map((s) => <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.department}</td><td>{s.marks}</td></tr>)}
        </tbody>
      </table>
    </section>
  );
}
export default Student;
