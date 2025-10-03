import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col } from "react-bootstrap";
import { toast } from "react-toastify";
import OrderTracker from "../components/OrderTracker";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function DashboardBuyer() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await axios.get(`${API}/api/orders/showOrders/buyer`, {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                });
                setOrders(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Failed to load buyer orders:", err);
                toast.error("Failed to load orders");
                setOrders([]);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    return (
        <Container className="mt-4">
            <h4 className="mb-3">🛒 Your Recent Orders</h4>
            {loading ? (
                <p>Loading orders...</p>
            ) : orders.length > 0 ? (
                <Row xs={1} md={2} className="g-3">
                    {orders.slice(0, 6).map((o) => (
                        <Col key={o._id}>
                            <OrderTracker order={o} />
                        </Col>
                    ))}
                </Row>
            ) : (
                <p className="text-muted">No orders found or unauthorized access.</p>
            )}
        </Container>
    );
}

export default DashboardBuyer;