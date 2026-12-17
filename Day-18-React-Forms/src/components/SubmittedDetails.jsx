function SubmittedDetails({ student }) {
  if (!student) return <p className="notice info">Submit a valid form to see the student details here.</p>;
  const { values, kind } = student;
  return (
    <section className="card" aria-label="Submitted details">
      <h2>Submitted student details <span className="badge">{kind} form</span></h2>
      <table>
        <tbody>
          <tr><th>Name</th><td>{values.name}</td></tr>
          <tr><th>Roll number</th><td>{values.roll}</td></tr>
          <tr><th>Email</th><td>{values.email}</td></tr>
          <tr><th>Department</th><td>{values.department}</td></tr>
          <tr><th>Gender</th><td>{values.gender}</td></tr>
        </tbody>
      </table>
    </section>
  );
}
export default SubmittedDetails;
