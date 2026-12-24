import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./hooks/useAuth";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import CreateEventPage from "./pages/CreateEventPage";
import EditEventPage from "./pages/EditEventPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import EventRegistrationsPage from "./pages/EventRegistrationsPage";
import EventsPage from "./pages/EventsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import UserDashboardPage from "./pages/UserDashboardPage";

export default function App() {
  const { user } = useAuth();
  const homePath = user?.role === "admin" ? "/admin" : "/events";

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={homePath} replace /> : <LoginPage />} />
      <Route
        path="/register"
        element={user ? <Navigate to={homePath} replace /> : <RegisterPage />}
      />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailsPage />} />

          <Route element={<ProtectedRoute role="user" />}>
            <Route path="/dashboard" element={<UserDashboardPage />} />
          </Route>

          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/events/new" element={<CreateEventPage />} />
            <Route path="/admin/events/:id/edit" element={<EditEventPage />} />
            <Route path="/admin/events/:id/registrations" element={<EventRegistrationsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<Navigate to={user ? homePath : "/login"} replace />} />
    </Routes>
  );
}