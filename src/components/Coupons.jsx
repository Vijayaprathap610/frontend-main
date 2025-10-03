import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../contexts/AuthContext.jsx';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Button, Card, Container, Form, ListGroup } from 'react-bootstrap';

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function Coupons() {
    const { user } = useContext(AuthContext);
    const [coupons, setCoupons] = useState([]);
    const [form, setForm] = useState({ description: "", discountPercent: "", expiresAt: "" });

    async function load() {
        try {
            const { data } = await axios.get(`${API}/api/coupons/showCoupons`);
            setCoupons(data);
        } catch {
            toast.error("Failed to load coupons");
        }
    }
    useEffect(() => { load(); }, []);

    async function createCoupon(e) {
        e.preventDefault();
        try {
            const payload = { ...form, discountPercent: Number(form.discountPercent) };
            const { data } = await axios.post(`${API}/api/coupons/addCoupon`, payload);
            setCoupons((prev) => [data, ...prev]);
            setForm({ description: "", discountPercent: "", expiresAt: "" });
            toast.success("Coupon created");
        } catch {
            toast.error("Create failed");
        }
    }

    async function deleteCoupon(id) {
        try {
            await axios.delete(`${API}/api/coupons/eraseCoupon/${id}`);
            setCoupons((prev) => prev.filter((c) => c._id !== id));
            toast.success("Deleted");
        } catch {
            toast.error("Delete failed");
        }
    }

    return (
        <Container className="mt-3">
            {user?.role === "seller" && (
                <Card className="card-shadow p-3 mb-3">
                    <h5>Create coupon</h5>
                    <Form onSubmit={createCoupon}>
                        <Form.Group className="mb-2">
                            <Form.Label>Description</Form.Label>
                            <Form.Control value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
                        </Form.Group>
                        <Form.Group className="mb-2">
                            <Form.Label>Discount %</Form.Label>
                            <Form.Control type="number" value={form.discountPercent} onChange={(e) => setForm({ ...form, discountPercent: e.target.value })} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Expires at</Form.Label>
                            <Form.Control type="date" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} required />
                        </Form.Group>
                        <Button type="submit" variant="danger">Create</Button>
                    </Form>
                </Card>
            )}


            <Card className="card-shadow p-3">
                <h5>Available coupons</h5>
                <ListGroup className="mt-2">
                    {coupons.map((c) => (
                        <ListGroup.Item key={c._id} className="d-flex justify-content-between align-items-center">
                            <div>
                                <div className="fw-semibold">{c.description}</div>
                                <small className="text-muted">Discount: {c.discountPercent}% • Expires: {new Date(c.expiresAt).toLocaleDateString()}</small>
                            </div>
                            {user?.role === "seller" && (
                                <Button size="sm" variant="outline-danger" onClick={() => deleteCoupon(c._id)}>Delete</Button>
                            )}
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </Card>
        </Container>


    )
}

export default Coupons