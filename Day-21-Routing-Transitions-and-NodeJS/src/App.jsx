import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import StudentsLayout from "./pages/StudentsLayout.jsx";
import StudentsIndex from "./pages/StudentsIndex.jsx";
import StudentProfile from "./pages/StudentProfile.jsx";
import StudentInfo from "./pages/StudentInfo.jsx";
import StudentMarks from "./pages/StudentMarks.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="students" element={<StudentsLayout />}>          {/* parent  */}
          <Route index element={<StudentsIndex />} />                  {/* /students */}
          <Route path=":id" element={<StudentProfile />}>              {/* /students/3  (dynamic) */}
            <Route index element={<StudentInfo />} />                  {/* /students/3 */}
            <Route path="marks" element={<StudentMarks />} />          {/* /students/3/marks */}
          </Route>
        </Route>
        <Route path="*" element={<section className="card"><h2>404 - page not found</h2></section>} />
      </Route>
    </Routes>
  );
}
export default App;
