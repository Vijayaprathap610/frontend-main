import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function ProtectedRoute({ children, roles }) {
    const { user, loading } = useAuth();

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" replace />;

    const role = user.role?.toLowerCase();
    if (roles && !roles.includes(role)) return <Navigate to="/" replace />;

    return children;
}

export default ProtectedRoute;
