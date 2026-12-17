import { useOutletContext } from "react-router-dom";

function StudentInfo() {
  const student = useOutletContext();
  return (
    <table>
      <tbody>
        <tr><th>Student ID</th><td>{student.id}</td></tr>
        <tr><th>Department</th><td>{student.department}</td></tr>
        <tr><th>Email</th><td>{student.email}</td></tr>
      </tbody>
    </table>
  );
}
export default StudentInfo;
