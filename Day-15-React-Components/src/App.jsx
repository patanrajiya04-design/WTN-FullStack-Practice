import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import StudentList from "./components/StudentList.jsx";
import StudentDetails from "./components/StudentDetails.jsx";
import { students } from "./data/students.js";

function App() {
  const [selected, setSelected] = useState(null);
  return (
    <div className="app">
      <Header title="Student Management System" subtitle="Day 15 - Components and JSX" />
      <StudentList students={students} selectedId={selected?.id} onSelect={setSelected} />
      <h2>Selected student</h2>
      <StudentDetails student={selected} />
      <Footer />
    </div>
  );
}
export default App;
