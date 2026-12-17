import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

// Wraps pages that need a login. "roles" (optional) lists who may open the page.
export default function ProtectedRoute({ roles }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (roles && !roles.includes(user.role)) {
    return <div className="panel"><h2>Not allowed</h2><p>Your role ({user.role}) cannot open this page.</p></div>;
  }
  return <Outlet />;
}
