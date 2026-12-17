// A component is just a JavaScript function that returns JSX (HTML-like code).
// The student information arrives as "props" (the object in the brackets).
function Welcome({ student }) {
  return (
    <section className="card" aria-label="Welcome">
      <h2>Welcome, {student.name}!</h2>
      <p className="muted">Here is your student information.</p>
      <table>
        <tbody>
          <tr><th>Student ID</th><td>{student.id}</td></tr>
          <tr><th>Name</th><td>{student.name}</td></tr>
          <tr><th>Department</th><td>{student.department}</td></tr>
          <tr><th>Marks</th><td>{student.marks}</td></tr>
        </tbody>
      </table>
    </section>
  );
}

export default Welcome;
