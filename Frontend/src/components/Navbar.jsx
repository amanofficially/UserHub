import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Logout button click hone par context ka logout call karo aur home page pe bhej do
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Brand name */}
        <Link to="/" className="text-xl font-bold text-primary-600">
          UserHub
        </Link>

        {/* Right side links - user ke login state ke hisab se dikhte hain */}
        <div className="flex items-center gap-4">
          {!user && (
            <>
              <Link
                to="/login"
                className="text-slate-600 hover:text-primary-600 font-medium"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}

          {user && (
            <>
              <Link
                to="/dashboard"
                className="text-slate-600 hover:text-primary-600 font-medium"
              >
                Dashboard
              </Link>

              {/* Admin Panel link sirf admin role wale user ko dikhega */}
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="text-slate-600 hover:text-primary-600 font-medium"
                >
                  Admin Panel
                </Link>
              )}

              {/* User ka naam aur role chip */}
              <span className="hidden sm:inline-block text-sm text-slate-500">
                Hi, {user.name} -{user.role}-
              </span>

              <button
                onClick={handleLogout}
                className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
