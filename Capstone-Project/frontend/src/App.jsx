import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Students from "./pages/Students.jsx";
import RegisterStudent from "./pages/RegisterStudent.jsx";
import Courses from "./pages/Courses.jsx";
import Marks from "./pages/Marks.jsx";

// The role list on a route hides the page from other roles. The REAL protection is on the server:
// even if someone opens a hidden page, the API still answers 403.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/marks" element={<Marks />} />
        </Route>
        <Route element={<ProtectedRoute roles={["ADMIN", "FACULTY"]} />}>
          <Route path="/students" element={<Students />} />
        </Route>
        <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
          <Route path="/register-student" element={<RegisterStudent />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
