import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Spin } from "antd";


function PageLoader() {
  return (
    <div style={{
      height: "100vh", display: "flex",
      alignItems: "center", justifyContent: "center",
    }}>
      <Spin size="large" tip="Loading..." />
    </div>
  );
}

// ─── PrivateRoute ─────────────────────────────────────────────────────────────

export function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

// ─── PublicRoute ──────────────────────────────────────────────────────────────

export function PublicRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return children;
}

// ─── RoleRoute ────────────────────────────────────────────────────────────────

export function RoleRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
