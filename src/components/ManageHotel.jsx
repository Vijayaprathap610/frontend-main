import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import HotelCard from "../components/HotelCard";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function ManageHotel() {
    const { user } = useContext(AuthContext);
    const [hotels, setHotels] = useState([]);
    const [form, setForm] = useState({
        name: "",
        address: "",
        phone: "",
        description: "",
    });

    const token = localStorage.getItem("token");

    const load = async () => {
        if (!user?._id) return;
        try {
            const { data } = await axios.get(`${API}/api/hotels/showHotel/${user._id}`, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            });
            setHotels(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to load hotels:", err);
            toast.error("Failed to load hotels");
            setHotels([]);
        }
    };

    useEffect(() => {
        load();
    }, [user?._id]);

    const createHotel = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(`${API}/api/hotels/addHotel`, form, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            });
            toast.success("Hotel created");
            setHotels((prev) => [data, ...prev]);
            setForm({ name: "", address: "", phone: "", description: "" });
        } catch (err) {
            console.error("Create failed:", err);
            toast.error("Create failed");
        }
    };

    const deleteHotel = async (id) => {
        try {
            await axios.delete(`${API}/api/hotels/eraseHotel/${id}`, {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
            });
            toast.success("Deleted");
            setHotels((prev) => prev.filter((h) => h._id !== id));
        } catch (err) {
            console.error("Delete failed:", err);
            toast.error("Delete failed");
        }
    };

    return (
        <Container className="mt-4">
            <Row>
                <Col md={5}>
                    <Card className="card-shadow p-3">
                        <h5>Create Restaurant</h5>
                        <Form onSubmit={createHotel}>
                            <Form.Group className="mb-2">
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    required
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Address</Form.Label>
                                <Form.Control
                                    value={form.address}
                                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                                    required
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    required
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    value={form.description}
                                    onChange={(e) =>
                                        setForm({ ...form, description: e.target.value })
                                    }
                                />
                            </Form.Group>
                            <Button type="submit" variant="danger">
                                Create
                            </Button>
                        </Form>
                    </Card>
                </Col>
                <Col md={7}>
                    <Row xs={1} md={2} className="g-3">
                        {hotels.length > 0 ? (
                            hotels.map((h) => (
                                <Col key={h._id}>
                                    <HotelCard hotel={h} isOwner onDelete={deleteHotel} />
                                </Col>
                            ))
                        ) : (
                            <Col>
                                <p className="text-muted">No hotels found.</p>
                            </Col>
                        )}
                    </Row>
                </Col>
            </Row>
        </Container>
    );
}

export default ManageHotel;