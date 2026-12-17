import { useOutletContext } from "react-router-dom";

function StudentMarks() {
  const student = useOutletContext();
  return (
    <table>
      <thead><tr><th>Subject</th><th>Marks</th></tr></thead>
      <tbody>
        {Object.entries(student.subjects).map(([subject, mark]) => (
          <tr key={subject}><td>{subject}</td><td>{mark}</td></tr>
        ))}
        <tr><th>Total</th><th data-testid="marks-total">{student.marks}</th></tr>
      </tbody>
    </table>
  );
}
export default StudentMarks;
