import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

  axios.defaults.baseURL = API;

  // ✅ Helper: Apply or clear token in axios header
  const applyToken = (token) => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  };

  // ✅ Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser(parsed);
      applyToken(parsed.token);
    } else {
      applyToken(null);
    }
    setLoading(false);
  }, []);

  // ✅ Login
  const login = async (email, password) => {
    try {
      const { data } = await axios.post("/api/auth/login", { email, password });

      const userData = {
        _id: data?.user?._id,
        name: data?.user?.name,
        email: data?.user?.email,
        mobile: data?.user?.mobile,
        role: (data?.user?.role || "").toLowerCase(),
        token: data?.token,
      };

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      applyToken(userData.token);

      toast.success("Login successful!");
      return userData;
    } catch (err) {
      console.error("Login error:", err);
      toast.error(err.response?.data?.message || "Invalid email or password");
      throw err;
    }
  };

  // ✅ Register
  const register = async (info) => {
    await axios.post("/api/auth/register", info);
    toast.success("Account created! Please log in.");
  };

  // ✅ Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    applyToken(null);
    toast.info("Logged out");
    window.location.href = "/";
  };

  const value = { user, loading, login, register, logout };

  if (loading)
    return <div className="text-center mt-5 fw-semibold">Loading...</div>;

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
