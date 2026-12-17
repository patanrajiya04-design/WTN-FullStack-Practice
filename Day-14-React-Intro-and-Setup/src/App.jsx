import Welcome from "./components/Welcome.jsx";
import { students } from "./data/students.js";

// App is the ROOT component. main.jsx puts it on the page.
function App() {
  return (
    <div className="app">
      <header className="site">
        <h1>Student Management System</h1>
        <p>Day 14 - Introduction to React and project setup</p>
      </header>
      <Welcome student={students[0]} />
    </div>
  );
}

export default App;
