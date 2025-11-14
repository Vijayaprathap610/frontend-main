import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Button, Card, Container, Form, ListGroup, Row, Col, Badge } from 'react-bootstrap';

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function Coupons() {
    const { user } = useAuth();
    const [coupons, setCoupons] = useState([]);
    const [form, setForm] = useState({ description: "", discountPercent: "", expiresAt: "" });

    async function load() {
        try {
            const { data } = await axios.get(`${API}/api/coupons/showCoupons`);
            setCoupons(data.data || []);
        } catch {
            toast.error("Failed to load coupons");
            setCoupons([]);
        }
    }

    useEffect(() => { load(); }, []);

    async function createCoupon(e) {
        e.preventDefault();
        try {
            const payload = { ...form, discountPercent: Number(form.discountPercent) };
            const { data } = await axios.post(`${API}/api/coupons/addCoupon`, payload);
            setCoupons((prev) => [data.data, ...prev]);
            setForm({ description: "", discountPercent: "", expiresAt: "" });
            toast.success("Coupon created successfully!");
        } catch {
            toast.error("Failed to create coupon");
        }
    }

    async function deleteCoupon(id) {
        try {
            await axios.delete(`${API}/api/coupons/eraseCoupon/${id}`);
            setCoupons((prev) => prev.filter((c) => c._id !== id));
            toast.success("Coupon deleted");
        } catch {
            toast.error("Delete failed");
        }
    }

    return (
        <Container className="mt-4">
            <h3 className="text-center fw-bold mb-4">🎟️ Manage Coupons</h3>

            {user?.role === "seller" && (
                <Card className="shadow-sm p-4 mb-4">
                    <h5 className="mb-3 text-danger">Create New Coupon</h5>
                    <Form onSubmit={createCoupon}>
                        <Row>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control
                                        placeholder="e.g. 10% off on all pizzas"
                                        value={form.description}
                                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={3}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Discount %</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="10"
                                        value={form.discountPercent}
                                        onChange={(e) => setForm({ ...form, discountPercent: e.target.value })}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={3}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Expires At</Form.Label>
                                    <Form.Control
                                        type="date"
                                        value={form.expiresAt}
                                        onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={2} className="d-flex align-items-end">
                                <Button type="submit" variant="danger" className="w-100">
                                    Create
                                </Button>
                            </Col>
                        </Row>
                    </Form>
                </Card>
            )}

            <Card className="shadow-sm p-4">
                <h5 className="mb-3">Available Coupons</h5>
                <ListGroup variant="flush">
                    {Array.isArray(coupons) && coupons.length > 0 ? (
                        coupons.map((c) => (
                            <ListGroup.Item
                                key={c._id}
                                className="d-flex justify-content-between align-items-center py-3"
                            >
                                <div>
                                    <h6 className="mb-1 text-dark fw-semibold">{c.description}</h6>
                                    <div className="text-muted small mb-1">
                                        Code: <span className="fw-bold text-danger">{c.code}</span>
                                    </div>
                                    <div>
                                        <Badge bg="warning" text="dark" className="me-2">
                                            {c.discountPercent}% OFF
                                        </Badge>
                                        <small className="text-muted">
                                            Expires: {new Date(c.expiresAt).toLocaleDateString()}
                                        </small>
                                    </div>
                                </div>
                                {user?.role === "seller" && (
                                    <Button
                                        size="sm"
                                        variant="outline-danger"
                                        onClick={() => deleteCoupon(c._id)}
                                    >
                                        Delete
                                    </Button>
                                )}
                            </ListGroup.Item>
                        ))
                    ) : (
                        <div className="text-center text-muted py-3">No coupons available</div>
                    )}
                </ListGroup>
            </Card>
        </Container>
    );
}

export default Coupons;
