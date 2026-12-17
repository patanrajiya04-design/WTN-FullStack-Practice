import withLogger from "../hoc/withLogger.jsx";

function CourseList({ courses }) {
  return (
    <section>
      <h2>Course list</h2>
      <table>
        <thead><tr><th>ID</th><th>Title</th><th>Credits</th></tr></thead>
        <tbody>
          {courses.map((c) => (
            <tr key={c.id}><td>{c.id}</td><td>{c.title}</td><td>{c.credits}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
export default withLogger(CourseList);
