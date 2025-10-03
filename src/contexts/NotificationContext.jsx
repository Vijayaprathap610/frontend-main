import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { AuthContext } from "../contexts/AuthContext.jsx";

const NotificationContext = createContext(null);
const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function NotificationProvider({ children }) {
  const { user } = useContext(AuthContext);
  const [notifications, setNotifications] = useState([]);

  // 🔐 Token helper
  const getAuthHeader = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.warn("Missing token. Please log in.");
      return null;
    }
    return { Authorization: `Bearer ${token}` };
  };

  // 📥 Fetch notifications
  useEffect(() => {
    if (!user) return;

    const headers = getAuthHeader();
    if (!headers) return;

    (async () => {
      try {
        const { data } = await axios.get(`${API}/api/notifications/showNotify`, { headers });
        setNotifications(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.response?.status === 401) {
          toast.warn("Session expired. Please log in again.");
        } else {
          console.error("Notification fetch error:", err);
          toast.error("Failed to load notifications.");
        }
      }
    })();
  }, [user]);

  // ✅ Mark as seen
  async function markSeen(id) {
    const headers = getAuthHeader();
    if (!headers) return;

    try {
      await axios.put(
        `${API}/api/notifications/editNotify/${id}`,
        { seen: true },
        { headers }
      );
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, seen: true } : n))
      );
    } catch (err) {
      console.error("Mark seen error:", err);
      toast.error("Failed to mark notification as seen.");
    }
  }

  const value = { notifications, markSeen };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

// 🧩 Hook export
function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotifications must be used within <NotificationProvider>");
  }
  return ctx;
}

export default NotificationProvider;
export { useNotifications };
