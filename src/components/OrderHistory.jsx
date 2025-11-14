import axios from "axios";
import React, { useEffect, useState } from "react";
import { Col, Container, Row, Button, Spinner, Badge, Card, ListGroup, } from "react-bootstrap";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext.jsx";
import OrderTracker from "../components/OrderTracker.jsx";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function OrderHistory() {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(null);

    useEffect(() => {
        if (user) loadOrders();
    }, [user]);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const headers = { Authorization: `Bearer ${user.token}` };

            const endpoint =
                user.role === "seller"
                    ? `${API}/api/orders/showOrders/seller`
                    : `${API}/api/orders/showOrders/buyer`;

            const res = await axios.get(endpoint, { headers });
            setOrders(res.data?.data || []);
        } catch (err) {
            console.error("Load orders error:", err);
            toast.error("Failed to load order history");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (order) => {
        const allowed = ["completed", "delivered", "rejected"];
        if (!allowed.includes(order.status)) {
            toast.info("Only completed, delivered, or rejected orders can be deleted.");
            return;
        }

        if (!window.confirm(`Delete Order #${order._id.slice(-6)}?`)) return;
        setDeleting(order._id);

        try {
            const headers = { Authorization: `Bearer ${user.token}` };
            const endpoint =
                user.role === "seller"
                    ? `${API}/api/orders/eraseOrder/seller/${order._id}`
                    : `${API}/api/orders/eraseOrder/buyer/${order._id}`;

            const res = await axios.delete(endpoint, { headers });
            toast.success(res.data?.message || "Order deleted successfully");
            setOrders((prev) => prev.filter((o) => o._id !== order._id));
        } catch (err) {
            console.error("Delete order error:", err);
            toast.error(err?.response?.data?.message || "Failed to delete order");
        } finally {
            setDeleting(null);
        }
    };

    const getBadgeColor = (status) => {
        switch (status) {
            case "completed":
                return "success";
            case "delivered":
                return "info";
            case "rejected":
                return "danger";
            case "processing":
                return "warning";
            default:
                return "secondary";
        }
    };

    return (
        <Container className="mt-4">
            <h3 className="fw-bold mb-4 text-primary">Order History</h3>

            {loading ? (
                <div className="text-center mt-5">
                    <Spinner animation="border" />
                    <p className="mt-2">Loading your orders...</p>
                </div>
            ) : orders.length === 0 ? (
                <p className="text-center text-muted mt-4">
                    No orders found yet.
                </p>
            ) : (
                <Row xs={1} md={2} lg={2} className="g-4">
                    {orders.map((order) => {
                        const canDelete = ["completed", "delivered", "rejected"].includes(
                            order.status
                        );
                        const buyer = order.buyer || {};

                        return (
                            <Col key={order._id}>
                                <Card className="shadow-sm border-0 rounded-4 h-100">
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <div>
                                                <h5 className="fw-semibold">
                                                    Order #{order._id.slice(-6)}
                                                </h5>
                                                <Badge
                                                    bg={getBadgeColor(order.status)}
                                                    className="text-uppercase px-3 py-2"
                                                >
                                                    {order.status}
                                                </Badge>
                                            </div>

                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                disabled={deleting === order._id || !canDelete}
                                                onClick={() => handleDelete(order)}
                                            >
                                                {deleting === order._id ? (
                                                    <>
                                                        <Spinner
                                                            as="span"
                                                            animation="border"
                                                            size="sm"
                                                            className="me-2"
                                                        />
                                                        Deleting...
                                                    </>
                                                ) : (
                                                    "Delete"
                                                )}
                                            </Button>
                                        </div>

                                        {/* Buyer Info (for seller view) */}
                                        {user.role === "seller" && (
                                            <div className="mb-3">
                                                <p className="mb-1">
                                                    <strong>Buyer:</strong> {buyer.name || "N/A"}
                                                </p>

                                                <p className="mb-1">
                                                    <strong>Phone:</strong>{" "}
                                                    {order.deliveryAddress?.number
                                                        ? `+91 ${order.deliveryAddress.number}`
                                                        : "N/A"}
                                                </p>

                                                <p className="mb-0 text-muted">
                                                    <strong>Address:</strong>{" "}
                                                    {[
                                                        order.deliveryAddress?.street,
                                                        order.deliveryAddress?.city,
                                                        order.deliveryAddress?.pincode,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(", ") || "N/A"}
                                                </p>

                                            </div>
                                        )}

                                        {/* Food Items */}
                                        <ListGroup variant="flush" className="small mb-3">
                                            {order.items.map((item, idx) => (
                                                <ListGroup.Item key={idx}>
                                                    {item.name} × {item.quantity} — ₹
                                                    {(item.price * item.quantity).toFixed(2)}
                                                </ListGroup.Item>
                                            ))}
                                        </ListGroup>

                                        <p className="fw-semibold text-end text-primary">
                                            Total: ₹{order.total?.toFixed(2) || 0}
                                        </p>

                                        {/* Order tracker */}
                                        <OrderTracker order={order} />
                                    </Card.Body>
                                    <Card.Footer className="text-end text-muted small">
                                        {new Date(order.createdAt).toLocaleString()}
                                    </Card.Footer>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            )}
        </Container>
    );
}

export default OrderHistory;
