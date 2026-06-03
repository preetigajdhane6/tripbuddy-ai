import { Link, useNavigate } from "react-router-dom";
import { Compass, LogOut, LayoutDashboard, Shield } from "lucide-react";
import { useAppDispatch, useAuth } from "@/hooks/useAuth";
import { logout } from "@/store/authSlice";

export default function Navbar() {
  const { user, accessToken } = useAuth();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-brand-700">
          <Compass className="h-6 w-6" /> TripBuddy <span className="text-brand-500">AI</span>
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {accessToken ? (
            <>
              <Link to="/dashboard" className="hidden items-center gap-1 hover:text-brand-600 sm:flex">
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </Link>
              <Link to="/plan" className="hover:text-brand-600">Plan a Trip</Link>
              {user?.role === "ADMIN" && (
                <Link to="/admin" className="flex items-center gap-1 text-amber-600 hover:text-amber-700">
                  <Shield className="h-4 w-4" /> Admin
                </Link>
              )}
              <Link to="/profile" className="hover:text-brand-600">{user?.name}</Link>
              <button onClick={handleLogout} className="flex items-center gap-1 text-slate-500 hover:text-red-600">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-brand-600">Login</Link>
              <Link to="/register" className="rounded-lg bg-brand-600 px-3 py-1.5 text-white hover:bg-brand-700">
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
