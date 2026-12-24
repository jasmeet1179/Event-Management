const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const STORAGE_KEY = "event_auth";

export const getSavedAuth = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};
export const saveAuth = (auth) => localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
export const clearAuth = () => localStorage.removeItem(STORAGE_KEY);

export const apiRequest = async (path, { method = "GET", body } = {}) => {
  const token = getSavedAuth()?.token;
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Please try again.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) window.dispatchEvent(new Event("auth:expired"));
    throw new Error(data.message || "Something went wrong");
  }
  return data;
};