import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button, Spinner, Badge } from "react-bootstrap";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function DashboardSeller() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const storedUser = localStorage.getItem("user");
    const token = storedUser ? JSON.parse(storedUser).token : null;

    const loadOrders = async () => {
        if (!token) {
            toast.error("Session expired. Please log in again.");
            setLoading(false);
            return;
        }

        try {
            const { data } = await axios.get(`${API}/api/orders/showOrders/seller`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            setOrders(Array.isArray(data.data) ? data.data : []);
        } catch (err) {
            console.error("Failed to load seller orders:", err);
            toast.error("Failed to fetch orders. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(
                `${API}/api/orders/editOrder/${id}/status`,
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            toast.success(`Order marked as "${status}"`);
            setOrders((prev) =>
                prev.map((order) => (order._id === id ? { ...order, status } : order))
            );
        } catch (err) {
            console.error("Failed to update order status:", err);
            toast.error("Order status update failed");
        }
    };

    const statusColor = (status) => {
        switch (status) {
            case "pending": return "warning";
            case "accepted": return "primary";
            case "preparing": return "info";
            case "on-route": return "secondary";
            case "delivered": return "success";
            case "rejected": return "danger";
            default: return "dark";
        }
    };

    useEffect(() => {
        loadOrders();
    }, [token]);

    return (
        <Container className="mt-4">
            <h4 className="mb-3">📦 Seller Orders</h4>

            {loading ? (
                <div className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                    <p>Loading orders...</p>
                </div>
            ) : orders.length > 0 ? (
                <Row xs={1} className="g-3">
                    {orders.map((order) => (
                        <Col key={order._id}>
                            <Card className="shadow-sm p-3">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div className="fw-semibold">
                                            Order #{order._id.slice(-6)}{" "}
                                            <Badge bg={statusColor(order.status)}>{order.status}</Badge>
                                        </div>
                                        <small className="text-muted d-block">
                                            {order.items?.length || 0} items •{" "}
                                            {order.deliveryAddress?.street || "N/A"},{" "}
                                            {order.deliveryAddress?.city || ""}
                                            
                                        </small>
                                        <small className="text-muted">
                                            Payment: {order.paymentMethod?.toUpperCase()} | ₹{order.total}
                                        </small>
                                    </div>

                                    <div className="d-flex gap-2">
                                        {order.status === "pending" && (
                                            <>
                                                <Button
                                                    size="sm"
                                                    variant="outline-success"
                                                    onClick={() => updateStatus(order._id, "accepted")}
                                                >
                                                    Accept
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="outline-danger"
                                                    onClick={() => updateStatus(order._id, "rejected")}
                                                >
                                                    Reject
                                                </Button>
                                            </>
                                        )}

                                        {order.status === "accepted" && (
                                            <Button
                                                size="sm"
                                                variant="outline-primary"
                                                onClick={() => updateStatus(order._id, "preparing")}
                                            >
                                                Start Preparing
                                            </Button>
                                        )}

                                        {order.status === "preparing" && (
                                            <Button
                                                size="sm"
                                                variant="outline-info"
                                                onClick={() => updateStatus(order._id, "on-route")}
                                            >
                                                Mark On Route
                                            </Button>
                                        )}

                                        {order.status === "on-route" && (
                                            <Button
                                                size="sm"
                                                variant="outline-success"
                                                onClick={() => updateStatus(order._id, "delivered")}
                                            >
                                                Mark Delivered
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <p className="text-muted">No orders found.</p>
            )}
        </Container>
    );
}

export default DashboardSeller;
