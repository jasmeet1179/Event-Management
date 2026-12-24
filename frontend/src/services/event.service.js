import { apiRequest } from "./api";

export const getEvents = (filters) => {
  const selected = Object.entries(filters).filter(([, value]) => value !== "");
  return apiRequest(`/events?${new URLSearchParams(selected)}`);
};

export const getEvent = (id) => apiRequest(`/events/${id}`);
export const registerForEvent = (id) => apiRequest(`/events/${id}/register`, { method: "POST" });
export const cancelRegistration = (id) =>
apiRequest(`/events/${id}/register`, { method: "DELETE" });

export const getMyEvents = () => apiRequest("/users/me/events");

export const createEvent = (body) => apiRequest("/events", { method: "POST", body });
export const updateEvent = (id, body) => apiRequest(`/events/${id}`, { method: "PUT", body });
export const cancelEvent = (id) => apiRequest(`/events/${id}`, { method: "DELETE" });
export const getEventRegistrations = (id) => apiRequest(`/events/${id}/registrations`);
export const getAdminStats = () => apiRequest("/admin/stats");