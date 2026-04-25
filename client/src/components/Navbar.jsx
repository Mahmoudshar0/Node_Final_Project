import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LogOut,
  User,
  BookOpen,
  LayoutDashboard,
  BookMarked,
} from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-indigo-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold text-indigo-600 flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <BookOpen className="text-indigo-600" size={28} />
          <span>EduPlatform</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-indigo-900 hover:text-indigo-600 font-medium transition-colors duration-200"
          >
            Courses
          </Link>

          <Link
            to="/api-docs"
            className="text-indigo-900 hover:text-indigo-600 font-medium flex items-center gap-1 transition-colors duration-200"
          >
            <BookMarked size={18} />
            API Docs
          </Link>

          {user ? (
            <>
              {user.role === "student" && (
                <Link
                  to="/my-courses"
                  className="text-indigo-900 hover:text-indigo-600 font-medium transition-colors duration-200"
                >
                  My Courses
                </Link>
              )}
              {(user.role === "teacher" || user.role === "admin") && (
                <Link
                  to="/dashboard"
                  className="text-indigo-900 hover:text-indigo-600 font-medium flex items-center gap-1 transition-colors duration-200"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
              )}
              <Link
                to="/profile"
                className="text-indigo-900 hover:text-indigo-600 font-medium flex items-center gap-1 transition-colors duration-200"
              >
                <User size={18} />
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-red-500 hover:text-red-600 font-medium transition-colors duration-200 cursor-pointer"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-indigo-900 hover:text-indigo-600 font-medium transition-colors duration-200"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors duration-200 active:scale-95 cursor-pointer"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
