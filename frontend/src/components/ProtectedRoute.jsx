
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Wait until login status is checked
  if (loading) {
    return <h2>Loading...</h2>;
  }

  // Redirect if user is not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Allow logged-in users
  return <Outlet />;
}

export default ProtectedRoute;
