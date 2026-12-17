import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="app">
      <header className="site">
        <h1>Student Management System</h1>
        <p>Day 20 - Context API and React Router</p>
        <nav className="menu">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/students">Student</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          {user ? (
            <a href="#logout" onClick={(e) => { e.preventDefault(); logout(); navigate("/login"); }}>Logout ({user.username})</a>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
      </header>
      <Outlet />   {/* the page of the current route appears here */}
    </div>
  );
}
export default Layout;
