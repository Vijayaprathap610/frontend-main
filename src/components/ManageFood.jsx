import axios from "axios";
import React, { useEffect, useState, useContext } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import FoodCard from "../components/FoodCard";
import { AuthContext } from "../contexts/AuthContext.jsx";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function ManageFood() {
    const { user } = useContext(AuthContext);
    const [hotels, setHotels] = useState([]);
    const [selectedHotel, setSelectedHotel] = useState("");
    const [foods, setFoods] = useState([]);
    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        image: "",
        available: true,
    });

    const token = localStorage.getItem("token");

    // ✅ Load hotels owned by this user
    useEffect(() => {
        if (!user?._id) return;
        (async () => {
            try {
                const { data } = await axios.get(`${API}/api/hotels/showHotel/${user._id}`, {
                    'Content-Type': 'application/json',
                    headers: { Authorization: `Bearer ${token}` },
                });
                setHotels(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error("Failed to load hotels:", err);
                toast.error("Failed to load hotels");
            }
        })();
    }, [user?._id]);

    // ✅ Load foods for selected hotel
    async function loadFoods() {
        if (!selectedHotel) return;
        try {
            const { data } = await axios.get(`${API}/api/foods/showFoods/${selectedHotel}`, {
                'Content-Type': 'application/json',
                headers: { Authorization: `Bearer ${token}` },
            });
            setFoods(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to load foods:", err);
            toast.error("Failed to load foods");
        }
    }

    useEffect(() => {
        loadFoods();
    }, [selectedHotel]);

    // ✅ Create food
    async function createFood(e) {
        e.preventDefault();
        try {
            const payload = {
                ...form,
                hotelId: selectedHotel,
                price: Number(form.price),
            };
            const { data } = await axios.post(`${API}/api/foods/addFood`, payload, {
                'Content-Type': 'application/json',
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Food added");
            setFoods((prev) => [data, ...prev]);
            setForm({ name: "", description: "", price: "", image: "", available: true });
        } catch (err) {
            console.error("Add failed:", err);
            toast.error("Add failed");
        }
    }

    // ✅ Toggle availability
    async function toggleAvailability(food) {
        try {
            const { data } = await axios.put(
                `${API}/api/foods/editFood/${food._id}`,
                { available: !food.available },
                { 'Content-Type': 'application/json', headers: { Authorization: `Bearer ${token}` } }
            );
            setFoods((prev) => prev.map((f) => (f._id === food._id ? data : f)));
        } catch (err) {
            console.error("Update failed:", err);
            toast.error("Update failed");
        }
    }

    // ✅ Delete food
    async function deleteFood(id) {
        try {
            await axios.delete(`${API}/api/foods/eraseFood/${id}`, {
                'Content-Type': 'application/json',
                headers: { Authorization: `Bearer ${token}` },
            });
            setFoods((prev) => prev.filter((f) => f._id !== id));
            toast.success("Deleted");
        } catch (err) {
            console.error("Delete failed:", err);
            toast.error("Delete failed");
        }
    }

    return (
        <Container className="mt-3">
            <Card className="card-shadow p-3 mb-3">
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>Select restaurant</Form.Label>
                        <Form.Select
                            value={selectedHotel}
                            onChange={(e) => setSelectedHotel(e.target.value)}
                        >
                            <option value="">Choose...</option>
                            {hotels.map((h) => (
                                <option key={h._id} value={h._id}>
                                    {h.name}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Form>
            </Card>

            {selectedHotel && (
                <Row>
                    <Col md={5}>
                        <Card className="card-shadow p-3">
                            <h5>Add food item</h5>
                            <Form onSubmit={createFood}>
                                <Form.Group className="mb-2">
                                    <Form.Label>Name</Form.Label>
                                    <Form.Control
                                        value={form.name}
                                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                                        required
                                    />
                                </Form.Group>
                                <Form.Group className="mb-2">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control
                                        value={form.description}
                                        onChange={(e) =>
                                            setForm({ ...form, description: e.target.value })
                                        }
                                    />
                                </Form.Group>
                                <Form.Group className="mb-2">
                                    <Form.Label>Price</Form.Label>
                                    <Form.Control
                                        type="number"
                                        value={form.price}
                                        onChange={(e) =>
                                            setForm({ ...form, price: e.target.value })
                                        }
                                        required
                                    />
                                </Form.Group>
                                <Form.Group className="mb-2">
                                    <Form.Label>Image URL</Form.Label>
                                    <Form.Control
                                        value={form.image}
                                        onChange={(e) => setForm({ ...form, image: e.target.value })}
                                    />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Check
                                        type="switch"
                                        label="Available"
                                        checked={form.available}
                                        onChange={(e) =>
                                            setForm({ ...form, available: e.target.checked })
                                        }
                                    />
                                </Form.Group>
                                <Button type="submit" variant="danger">
                                    Add
                                </Button>
                            </Form>
                        </Card>
                    </Col>
                    <Col md={7}>
                        <Row xs={2} md={3} className="g-3">
                            {foods.map((f) => (
                                <Col key={f._id}>
                                    <FoodCard food={f} onAdd={() => { }} />
                                    <div className="d-flex gap-2 mt-2">
                                        <Button
                                            size="sm"
                                            variant="outline-secondary"
                                            onClick={() => toggleAvailability(f)}
                                        >
                                            {f.available ? "Disable" : "Enable"}
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline-danger"
                                            onClick={() => deleteFood(f._id)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>
            )}
        </Container>
    );
}

export default ManageFood;