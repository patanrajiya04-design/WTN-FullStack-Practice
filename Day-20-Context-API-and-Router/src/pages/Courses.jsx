import { useStudents } from "../context/StudentContext.jsx";

function Courses() {
  const { courses } = useStudents();
  return (
    <section>
      <h2>Courses</h2>
      <div className="grid">
        {courses.map((c) => (
          <article key={c.id} className="card"><h3>{c.title}</h3><p className="muted">{c.credits} credits</p></article>
        ))}
      </div>
    </section>
  );
}
export default Courses;
