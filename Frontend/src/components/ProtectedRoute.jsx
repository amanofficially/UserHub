import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Ye component kisi bhi page ko "protect" karta hai
// adminOnly = true dene par sirf admin role wale user hi andar ja payenge
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useAuth();

  // Agar login nahi hai, to login page pe bhej do
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Agar route sirf admin ke liye hai aur user admin nahi hai, to dashboard pe bhej do
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  // Sab sahi hai, to jo page andar hai wo dikha do
  return children;
};

export default ProtectedRoute;
