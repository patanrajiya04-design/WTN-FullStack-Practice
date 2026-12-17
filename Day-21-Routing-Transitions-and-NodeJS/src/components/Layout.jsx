import { NavLink, Outlet, useLocation } from "react-router-dom";

function Layout() {
  const location = useLocation();
  return (
    <div className="app">
      <header className="site">
        <h1>Student Management System</h1>
        <p>Day 21 - Nested routes, dynamic routes and navigation</p>
        <nav className="menu">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/students">Students</NavLink>
        </nav>
      </header>
      {/* Routing transition: the key changes with the URL, so React builds a new element and the CSS fade runs */}
      <div key={location.pathname} className="fade">
        <Outlet />
      </div>
    </div>
  );
}
export default Layout;
