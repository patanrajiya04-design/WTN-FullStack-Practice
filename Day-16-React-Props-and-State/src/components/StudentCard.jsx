// PROPS: data passed IN from the parent. A component must never change its own props.
function StudentCard({ id, name, department, marks }) {
  const passed = marks >= 40;
  return (
    <article className="card student-card">
      <h3>{name}</h3>
      <p className="meta">ID {id} - {department}</p>
      <p>
        <span className="badge">Marks: {marks}</span>{" "}
        <span className={`badge ${passed ? "pass" : "fail"}`}>{passed ? "Pass" : "Fail"}</span>
      </p>
    </article>
  );
}
export default StudentCard;
