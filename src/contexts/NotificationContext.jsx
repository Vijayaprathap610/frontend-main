import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext.jsx";

const NotificationContext = createContext(null);
const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  const getAuthHeader = () => {
    if (!user?.token) return {};
    return { Authorization: `Bearer ${user.token}` };
  };

  useEffect(() => {
    if (!user?.token) return;

    const fetchNotifications = async () => {
      try {
        const { data } = await axios.get(`${API}/api/notifications/showNotify`, {
          headers: getAuthHeader(),
        });
        // ✅ Fix: extract array from { success, data }
        setNotifications(Array.isArray(data?.data) ? data.data : []);
      } catch (err) {
        if (err.response?.status === 401) {
          toast.warn("Session expired. Please log in again.");
        } else {
          console.error("Notification fetch error:", err);
        }
      }
    };

    fetchNotifications();
  }, [user]);

  async function markSeen(id) {
    try {
      await axios.put(
        `${API}/api/notifications/editNotify/${id}/seen`, // ✅ corrected endpoint
        { seen: true },
        { headers: getAuthHeader() }
      );
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, seen: true } : n))
      );
    } catch (err) {
      toast.error("Failed to mark notification as seen.");
    }
  }

  return (
    <NotificationContext.Provider value={{ notifications, markSeen }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotifications must be used within <NotificationProvider>");
  }
  return ctx;
}
