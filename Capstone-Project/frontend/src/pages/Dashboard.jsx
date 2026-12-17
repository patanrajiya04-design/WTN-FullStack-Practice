import { Link } from "react-router-dom";
import * as api from "../api/api.js";
import { isStaff, useAuth } from "../auth/AuthContext.jsx";
import Notice from "../components/Notice.jsx";
import { useLoad } from "./useLoad.js";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <section>
      <h1>Welcome, {user.username}</h1>
      <p className="muted">You are signed in as <strong>{user.role}</strong>.</p>
      {isStaff(user) ? <StaffDashboard /> : <StudentDashboard studentId={user.studentId} />}
    </section>
  );
}

function StaffDashboard() {
  const students = useLoad(api.listStudents);
  const courses = useLoad(api.listCourses);
  const marks = useLoad(api.listMarks);
  const error = students.error || courses.error || marks.error;
  const avg = marks.data?.length ? (marks.data.reduce((t, m) => t + m.score, 0) / marks.data.length).toFixed(1) : "-";
  const tile = (label, value, to) => (
    <Link to={to} className="tile"><span className="num">{value ?? "..."}</span><span>{label}</span></Link>
  );
  return (
    <>
      <Notice error={error} />
      <div className="tiles">
        {tile("Students", students.data?.length, "/students")}
        {tile("Courses", courses.data?.length, "/courses")}
        {tile("Marks entered", marks.data?.length, "/marks")}
        {tile("Average score", marks.data ? avg : null, "/marks")}
      </div>
    </>
  );
}

function StudentDashboard({ studentId }) {
  const report = useLoad(() => api.report(studentId), [studentId]);
  const inbox = useLoad(() => api.notifications(studentId), [studentId]);
  return (
    <div className="grid2">
      <div className="panel">
        <h2>My results</h2>
        <Notice error={report.error} />
        {report.data && (
          <>
            <p className="muted">{report.data.studentName} - {report.data.department}</p>
            <table>
              <thead><tr><th>Course</th><th>Score</th><th>Grade</th></tr></thead>
              <tbody>
                {report.data.results.length === 0 && <tr><td colSpan="3">No marks have been published yet.</td></tr>}
                {report.data.results.map((r) => (
                  <tr key={r.courseId}><td>{r.courseTitle}</td><td>{r.score}</td><td><span className="grade">{r.grade}</span></td></tr>
                ))}
              </tbody>
            </table>
            <p className="avg">Average: <strong>{report.data.average}</strong></p>
          </>
        )}
      </div>
      <div className="panel">
        <h2>Notifications</h2>
        <Notice error={inbox.error} />
        {inbox.data?.length === 0 && <p className="muted">Nothing new.</p>}
        <ul className="inbox">
          {inbox.data?.map((n) => (
            <li key={n.notificationId}>{n.message}<small>{new Date(n.createdAt).toLocaleString()}</small></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
