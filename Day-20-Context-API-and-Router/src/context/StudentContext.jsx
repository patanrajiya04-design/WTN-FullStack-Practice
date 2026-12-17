import { createContext, useContext } from "react";
import { students, courses } from "../data/students.js";

// Exercise 3: CONTEXT API. Any component can read this data with useStudents(),
// without the data being passed down through every parent as props ("prop drilling").
const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  return <StudentContext.Provider value={{ students, courses }}>{children}</StudentContext.Provider>;
}

export function useStudents() {
  const value = useContext(StudentContext);
  if (!value) throw new Error("useStudents must be used inside <StudentProvider>");
  return value;
}
