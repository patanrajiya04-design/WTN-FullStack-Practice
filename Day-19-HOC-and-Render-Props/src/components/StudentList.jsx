import withLogger from "../hoc/withLogger.jsx";

function StudentList({ students }) {
  return (
    <section>
      <h2>Student list</h2>
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Marks</th></tr></thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.department}</td><td>{s.marks}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

// Exercise 2: wrap the component with the HOC
export default withLogger(StudentList);
