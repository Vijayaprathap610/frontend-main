import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AuthContext = createContext();
const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const raw = localStorage.getItem("feasto:user");
    if (raw) {
      const parsed = JSON.parse(raw);
      setUser(parsed);
      axios.defaults.headers.common["Authorization"] = `Bearer ${parsed.token}`;
    }
    setLoading(false);
  }, []);

  // Keep axios header in sync with user token
  useEffect(() => {
    if (user?.token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [user]);

  // ✅ Login
  async function login(email, password) {
    try {
      const { data } = await axios.post(`${API}/api/auth/login`, { email, password });

      // Ensure role is always present and normalized
      const payload = {
        ...data.user,
        role: (data.user?.role || data.role || "").toLowerCase(),
        token: data.token,
      };

      setUser(payload);
      localStorage.setItem("feasto:user", JSON.stringify(payload));
      toast.success("Logged in");
      return payload;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Login failed");
      throw err;
    }
  }

  // ✅ Register
  async function register(info) {
    try {
      const { data } = await axios.post(`${API}/api/auth/register`, info);
      toast.success("Registered successfully. Please log in.");
      return data;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Register failed");
      throw err;
    }
  }

  // ✅ Fetch current user (refresh session)
  async function fetchMe() {
    try {
      const { data } = await axios.get(`${API}/api/users/showUser/${id}`);
      const updatedUser = {
        ...user,
        ...data,
        role: (data.role || user?.role || "").toLowerCase(),
      };
      setUser(updatedUser);
      localStorage.setItem("feasto:user", JSON.stringify(updatedUser));
      return updatedUser;
    } catch {
      logout();
      toast.error("Session expired. Please log in again.");
    }
  }

  // ✅ Logout
  function logout() {
    setUser(null);
    localStorage.removeItem("feasto:user");
    delete axios.defaults.headers.common["Authorization"];
    toast.info("Logged out");
  }

  const value = { user, loading, login, register, logout, fetchMe };

  if (loading) return <div className="text-center mt-5">Loading...</div>;

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ✅ Custom hook for convenience
export function useAuth() {
  return useContext(AuthContext);
}