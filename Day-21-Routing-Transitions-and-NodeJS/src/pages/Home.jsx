import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="card">
      <h2>Home</h2>
      <p>Open the <Link to="/students">students</Link> page, pick a student, then switch between the Info and Marks tabs.</p>
      <p className="muted">Every address below is a different route:
        <code> /students</code>, <code>/students/3</code>, <code>/students/3/marks</code></p>
    </section>
  );
}
export default Home;
