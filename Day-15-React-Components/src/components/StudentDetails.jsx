function StudentDetails({ student }) {
  if (!student) {
    return <p className="notice info">Click "View details" on a card to see the full record here.</p>;
  }
  const result = student.marks >= 40 ? "Pass" : "Fail";
  return (
    <section className="card" aria-label="Student details">
      <h2>Details of {student.name}</h2>
      <table>
        <tbody>
          <tr><th>Student ID</th><td>{student.id}</td></tr>
          <tr><th>Department</th><td>{student.department}</td></tr>
          <tr><th>Marks</th><td>{student.marks}</td></tr>
          <tr><th>Result</th><td><span className={`badge ${result === "Pass" ? "pass" : "fail"}`}>{result}</span></td></tr>
        </tbody>
      </table>
    </section>
  );
}
export default StudentDetails;
