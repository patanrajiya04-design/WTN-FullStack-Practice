import StudentCard from "./components/StudentCard.jsx";
import Counter from "./components/Counter.jsx";
import MarksCalculator from "./components/MarksCalculator.jsx";
import StudentSearch from "./components/StudentSearch.jsx";
import { students } from "./data/students.js";

function App() {
  return (
    <div className="app">
      <header className="site">
        <h1>Student Management System</h1>
        <p>Day 16 - Props and State</p>
      </header>

      <h2>Exercise 1: StudentCard with props</h2>
      <div className="grid">
        {/* the four props: id, name, department, marks */}
        <StudentCard id={students[0].id} name={students[0].name} department={students[0].department} marks={students[0].marks} />
        <StudentCard id={students[4].id} name={students[4].name} department={students[4].department} marks={students[4].marks} />
      </div>

      <h2>Exercise 2: Counter</h2>
      <Counter />

      <h2>Exercise 3: Marks calculator</h2>
      <MarksCalculator />

      <h2>Exercise 4: Search</h2>
      <StudentSearch students={students} />
    </div>
  );
}
export default App;
