import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { useAuth } from "../contexts/AuthContext.jsx";
import { toast } from "react-toastify";
import PaymentForm from "../components/PaymentForm.jsx";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function Payment() {
    const { id } = useParams();
    const { user } = useAuth();
    const { state } = useLocation();
    const navigate = useNavigate();

    const [order, setOrder] = useState(state?.order || null);
    const [loading, setLoading] = useState(!state?.order);

    useEffect(() => {
        // 🧩 Require login
        if (!user?.token) {
            toast.error("Please login to continue");
            navigate("/login");
            return;
        }

        // ✅ If order already passed via state, no need to fetch again
        if (state?.order) {
            setLoading(false);
            return;
        }

        // ✅ Ensure ID is valid
        if (!id || id === ":id") {
            toast.error("Invalid order ID");
            navigate("/orders");
            return;
        }

        // 🔄 Fetch order from backend
        const fetchOrder = async () => {
            try {
                const headers = { Authorization: `Bearer ${user.token}` };
                const res = await axios.get(`${API}/api/orders/showOrder/${id}`, { headers });
                setOrder(res.data?.data || res.data);
            } catch (err) {
                console.error("Order fetch error:", err);
                toast.error(err?.response?.data?.message || "Failed to fetch order");
                navigate("/orders");
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id, state?.order, user, navigate]);

    if (loading)
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <Spinner animation="border" variant="primary" />
                <span className="ms-2">Loading order details...</span>
            </div>
        );

    if (!order)
        return <p className="text-center mt-5 text-danger">Order not found</p>;

    return (
        <div className="container mt-3">
            <h4 className="mb-3">Payment</h4>
            <PaymentForm order={order} onSuccess={() => navigate("/orders")} />
        </div>
    );
}

export default Payment;
