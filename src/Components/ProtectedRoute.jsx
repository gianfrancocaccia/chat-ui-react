import { Navigate, Outlet } from "react-router-dom";
import { useChat } from "../context/ChatContext";

export default function ProtectedRoute() {
  const { isLoggedIn } = useChat();
  const logged = isLoggedIn || localStorage.getItem("isLoggedIn") === "true";

  if (!logged) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
