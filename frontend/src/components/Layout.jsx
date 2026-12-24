import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Button from "./Button";

const linkStyle = ({ isActive }) =>
  isActive ? "font-medium text-teal-800" : "text-slate-600 hover:text-slate-900";

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <span className="text-lg font-semibold">Event Management</span>
          <NavLink to="/events" className={linkStyle}>
            Events
          </NavLink>
          {user.role === "admin" ? (
            <NavLink to="/admin" className={linkStyle}>
              Admin dashboard
            </NavLink>
          ) : (
            <NavLink to="/dashboard" className={linkStyle}>
              My events
            </NavLink>
          )}
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-slate-600">{user.name}</span>
            <Button variant="secondary" onClick={logout}>
              Log out
            </Button>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}