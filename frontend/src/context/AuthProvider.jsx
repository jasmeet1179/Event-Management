import { useEffect, useState } from "react";
import { AuthContext } from "../hooks/useAuth";
import { clearAuth, getSavedAuth, saveAuth } from "../services/api";

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getSavedAuth);

  const login = (data) => {
    saveAuth(data);
    setAuth(data);
  };

  const logout = () => {
    clearAuth();
    setAuth(null);
  };

  useEffect(() => {
    window.addEventListener("auth:expired", logout);
    return () => window.removeEventListener("auth:expired", logout);
  }, []);

  return (
    <AuthContext.Provider value={{ user: auth?.user ?? null, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}