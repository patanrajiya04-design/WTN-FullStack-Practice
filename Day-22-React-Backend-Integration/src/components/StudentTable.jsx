function StudentTable({ students, onEdit, onDelete, busyId }) {
  if (students.length === 0) return <p className="notice info">No students to show.</p>;
  return (
    <table>
      <thead>
        <tr><th>ID</th><th>Name</th><th>Department</th><th>Email</th><th>Actions</th></tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.studentId}>
            <td>{s.studentId}</td>
            <td>{s.studentName}</td>
            <td>{s.department}</td>
            <td>{s.email}</td>
            <td>
              <div className="row">
                <button className="secondary" onClick={() => onEdit(s)}>Edit</button>
                <button className="danger" disabled={busyId === s.studentId} onClick={() => onDelete(s)}>Delete</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default StudentTable;
