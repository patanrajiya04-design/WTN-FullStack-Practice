import { useState } from "react";
import ControlledForm from "./components/ControlledForm.jsx";
import UncontrolledForm from "./components/UncontrolledForm.jsx";
import SubmittedDetails from "./components/SubmittedDetails.jsx";

function App() {
  const [submitted, setSubmitted] = useState(null);
  const handleSubmit = (values, kind) => setSubmitted({ values, kind });
  return (
    <div className="app">
      <header className="site">
        <h1>Student Management System</h1>
        <p>Day 18 - Forms, controlled and uncontrolled components, validation</p>
      </header>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(380px,1fr))" }}>
        <ControlledForm onSubmit={handleSubmit} />
        <UncontrolledForm onSubmit={handleSubmit} />
      </div>
      <h2>Exercise 5: submitted details</h2>
      <SubmittedDetails student={submitted} />
    </div>
  );
}
export default App;
