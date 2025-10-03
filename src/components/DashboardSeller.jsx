import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function DashboardSeller() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    const loadOrders = async () => {
        try {
            const { data } = await axios.get(`${API}/api/orders/showOrders/seller`, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            });
            setOrders(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to load seller orders:", err);
            toast.error("Unauthorized or failed to fetch orders");
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(
                `${API}/api/orders/editOrder/${id}/status`,
                { status },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            toast.success(`Order ${status}`);
            setOrders((prev) =>
                prev.map((o) => (o._id === id ? { ...o, status } : o))
            );
        } catch (err) {
            console.error("Failed to update status:", err);
            toast.error("Update failed");
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    return (
        <Container className="mt-4">
            <h4 className="mb-3">📦 Incoming Orders</h4>
            {loading ? (
                <p>Loading orders...</p>
            ) : orders.length > 0 ? (
                <Row xs={1} className="g-3">
                    {orders.map((o) => (
                        <Col key={o._id}>
                            <Card className="card-shadow p-3">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div className="fw-semibold">Order #{o._id.slice(-6)}</div>
                                        <small className="text-muted">
                                            {o.items?.length || 0} items • {o.deliveryAddress}
                                        </small>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="outline-success"
                                            onClick={() => updateStatus(o._id, "accepted")}
                                        >
                                            Accept
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline-danger"
                                            onClick={() => updateStatus(o._id, "rejected")}
                                        >
                                            Reject
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <p className="text-muted">No orders found or unauthorized access.</p>
            )}
        </Container>
    );
}

export default DashboardSeller;