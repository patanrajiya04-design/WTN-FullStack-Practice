import { useState } from "react";
import { LogProvider, useLog } from "./LogContext.jsx";
import StudentList from "./components/StudentList.jsx";
import CourseList from "./components/CourseList.jsx";
import DataFilter from "./render-props/DataFilter.jsx";
import { students, courses } from "./data/students.js";

function LogPanel() {
  const { lines = [] } = useLog();
  return (
    <section>
      <h2>Log written by the HOC</h2>
      <pre className="log" data-testid="log">{lines.length ? lines.join("\n") : "(nothing logged yet)"}</pre>
    </section>
  );
}

function Demo() {
  const [showCourses, setShowCourses] = useState(true);
  return (
    <div className="app">
      <header className="site">
        <h1>Student Management System</h1>
        <p>Day 19 - Higher Order Components and Render Props</p>
      </header>

      <h2>Exercise 1 and 2: withLogger</h2>
      <StudentList students={students} />
      <div className="row" style={{ margin: "12px 0" }}>
        <button className="secondary" onClick={() => setShowCourses(!showCourses)}>
          {showCourses ? "Hide" : "Show"} CourseList
        </button>
      </div>
      {showCourses && <CourseList courses={courses} />}
      <LogPanel />

      <h2>Exercise 3: render props</h2>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(380px,1fr))" }}>
        <div className="card">
          <h3>Same filter, rendered as a list</h3>
          <DataFilter items={students} fields={["name", "department"]}
            render={(list) => <ul>{list.map((s) => <li key={s.id}>{s.name} ({s.department})</li>)}</ul>} />
        </div>
        <div className="card">
          <h3>Same filter, rendered as badges</h3>
          <DataFilter items={courses} fields={["title"]}
            render={(list) => <div>{list.map((c) => <span key={c.id} className="badge" style={{ marginRight: 6 }}>{c.title}</span>)}</div>} />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LogProvider>
      <Demo />
    </LogProvider>
  );
}
