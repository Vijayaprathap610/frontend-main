import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Container, Row, Col, Card, Form, Button, Spinner } from "react-bootstrap";
import HotelCard from "../components/HotelCard";
import { useAuth } from "../contexts/AuthContext";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function ManageHotel() {
    const { user } = useAuth();
    const token = user?.token;
    const [hotels, setHotels] = useState([]);
    const [form, setForm] = useState({
        name: "",
        phone: "",
        description: "",
        address: { street: "", city: "", state: "", pincode: "" },
    });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        if (!token) return;
        (async () => {
            try {
                const { data } = await axios.get(`${API}/api/hotels/showHotels`);
                const myHotels = (data?.data || []).filter(
                    (h) => String(h.owner?._id || h.owner) === String(user?._id)
                );
                setHotels(myHotels);
            } catch (err) {
                console.error("Load hotels error:", err);
                toast.error("Failed to load hotels");
            } finally {
                setFetching(false);
            }
        })();
    }, [token, user?._id]);

    async function createHotel(e) {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post(`${API}/api/hotels/addHotel`, form, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Hotel created");
            setHotels((prev) => [data.data, ...prev]);
            setForm({
                name: "",
                phone: "",
                description: "",
                address: { street: "", city: "", state: "", pincode: "" },
            });
        } catch (err) {
            console.error("Create hotel error:", err);
            toast.error(err?.response?.data?.message || "Failed to create hotel");
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        if (!confirm("Delete this hotel?")) return;
        try {
            await axios.delete(`${API}/api/hotels/eraseHotel/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setHotels((prev) => prev.filter((h) => h._id !== id));
            toast.success("Hotel removed");
        } catch (err) {
            console.error("Delete error:", err);
            toast.error("Failed to delete hotel");
        }
    }

    return (
        <Container className="mt-4">
            <Row>
                <Col md={5}>
                    <Card className="p-3 shadow-sm">
                        <h5 className="mb-3">🏨 Create Hotel</h5>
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
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                    value={form.phone}
                                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-2">
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={2}
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                />
                            </Form.Group>

                            <h6 className="mt-3">📍 Address</h6>
                            {["street", "city", "state", "pincode"].map((field) => (
                                <Form.Group className="mb-2" key={field}>
                                    <Form.Label>{field}</Form.Label>
                                    <Form.Control
                                        value={form.address[field]}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                address: { ...form.address, [field]: e.target.value },
                                            })
                                        }
                                    />
                                </Form.Group>
                            ))}

                            <Button type="submit" variant="danger" disabled={loading}>
                                {loading ? <Spinner size="sm" animation="border" /> : "Create"}
                            </Button>
                        </Form>
                    </Card>
                </Col>

                <Col md={7}>
                    <Row xs={1} md={2} className="g-3">
                        {fetching ? (
                            <p>Loading...</p>
                        ) : hotels.length ? (
                            hotels.map((h) => (
                                <Col key={h._id}>
                                    <HotelCard hotel={h} onDelete={() => handleDelete(h._id)} />
                                </Col>
                            ))
                        ) : (
                            <p className="text-muted">No hotels yet.</p>
                        )}
                    </Row>
                </Col>
            </Row>
        </Container>
    );
}

export default ManageHotel;
