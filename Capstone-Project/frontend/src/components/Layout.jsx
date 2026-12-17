import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { isStaff, useAuth } from "../auth/AuthContext.jsx";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const out = () => { logout(); navigate("/login"); };

  return (
    <div className="shell">
      <header className="top">
        <div className="brand"><span className="logo">SP</span> Student Portal</div>
        {user && (
          <nav aria-label="Main menu">
            <NavLink to="/" end>Dashboard</NavLink>
            {isStaff(user) && <NavLink to="/students">Students</NavLink>}
            {user.role === "ADMIN" && <NavLink to="/register-student">Register student</NavLink>}
            <NavLink to="/courses">Courses</NavLink>
            <NavLink to="/marks">Marks</NavLink>
          </nav>
        )}
        {user && (
          <div className="who">
            <span className={`role role-${user.role.toLowerCase()}`}>{user.role}</span>
            <span>{user.username}</span>
            <button className="ghost" onClick={out}>Log out</button>
          </div>
        )}
      </header>
      <main><Outlet /></main>
      <footer className="foot">Capstone project - Wipro TalentNext - React, Spring Boot, MySQL, Kafka</footer>
    </div>
  );
}
