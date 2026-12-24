import { apiRequest } from "./api";

export const loginUser = (body) => apiRequest("/auth/login", { method: "POST", body });
export const registerUser = (body) => apiRequest("/auth/register", { method: "POST", body });