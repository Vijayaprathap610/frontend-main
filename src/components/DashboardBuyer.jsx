import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Spinner, Alert, Card } from "react-bootstrap";
import { toast } from "react-toastify";
import OrderTracker from "../components/OrderTracker";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function DashboardBuyer() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const storedUser = localStorage.getItem("user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const { data } = await axios.get(`${API}/api/orders/showOrders/buyer`, {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });

                // ✅ Support backend response shape { success, data }
                setOrders(Array.isArray(data?.data) ? data.data : []);
            } catch (err) {
                console.error("Failed to load buyer orders:", err);
                toast.error("Failed to load orders");
                setOrders([]);
            } finally {
                setLoading(false);
            }
        };

        if (token) fetchOrders();
        else {
            toast.warn("Session expired. Please log in again.");
            setLoading(false);
        }
    }, [token]);

    return (
        <Container className="mt-4">
            <h4 className="mb-4 fw-semibold text-primary">🛒 Your Recent Orders</h4>

            {loading ? (
                <div className="d-flex justify-content-center align-items-center py-5">
                    <Spinner animation="border" role="status" variant="primary" />
                </div>
            ) : orders.length > 0 ? (
                <Row xs={1} md={2} lg={3} className="g-4">
                    {orders.slice(0, 6).map((o) => (
                        <Col key={o._id}>
                            <Card className="shadow-sm border-0 h-100 rounded-4 hover-shadow">
                                <Card.Body>
                                    <OrderTracker order={o} />
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <Alert variant="light" className="border text-center py-5">
                    <h6 className="text-muted mb-1">No orders found</h6>
                    <p className="text-secondary mb-0">Make your first purchase to see your orders here!</p>
                </Alert>
            )}
        </Container>
    );
}

export default DashboardBuyer;
