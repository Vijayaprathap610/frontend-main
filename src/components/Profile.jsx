import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button, Card, Container, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { FaUserCircle } from "react-icons/fa";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function Profile() {
    const [form, setForm] = useState({ name: "", mobile: "" });
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    // ✅ FIXED: Use the correct storage key ("user")
    const storedUser = localStorage.getItem("user");
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;
    const id = parsedUser?._id;
    const token = parsedUser?.token;

    useEffect(() => {
        if (!id || !token) {
            toast.error("User not logged in");
            setFetching(false);
            return;
        }

        (async () => {
            try {
                const { data } = await axios.get(`${API}/api/users/showUser/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                setForm({
                    name: data?.data?.name || "",
                    mobile: data?.data?.mobile || "",
                });
            } catch (err) {
                console.error("Profile fetch error:", err);
                toast.error("Failed to load profile");
            } finally {
                setFetching(false);
            }
        })();
    }, [id, token]);

    async function save(e) {
        e.preventDefault();
        setLoading(true);

        if (!id || !token) {
            toast.error("User not logged in");
            setLoading(false);
            return;
        }

        try {
            await axios.put(`${API}/api/users/editUser/${id}`, form, {
                headers: { Authorization: `Bearer ${token}` },
            });
            toast.success("Profile updated successfully");
        } catch (err) {
            console.error("Update failed:", err);
            toast.error("Profile update failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Container
            className="d-flex justify-content-center align-items-center"
            style={{ minHeight: "85vh" }}
        >
            <Card className="card-shadow card-md p-4">
                <div className="text-center mb-4">
                    <FaUserCircle size={64} color="var(--primary)" />
                    <h5 className="mt-3 mb-0 fw-bold text-dark">Edit Profile</h5>
                    <small className="text-muted">Update your personal details</small>
                </div>

                {fetching ? (
                    <div className="text-center py-4">
                        <Spinner animation="border" variant="danger" />
                    </div>
                ) : (
                    <Form onSubmit={save}>
                        <Form.Group className="mb-3">
                            <Form.Label className="fw-semibold">Name</Form.Label>
                            <Form.Control
                                type="text"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                placeholder="Enter your name"
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label className="fw-semibold">Mobile</Form.Label>
                            <Form.Control
                                type="text"
                                value={form.mobile}
                                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                                placeholder="Enter your mobile number"
                                required
                            />
                        </Form.Group>

                        <div className="d-grid">
                            <Button
                                type="submit"
                                variant="danger"
                                disabled={loading}
                                className="fw-bold py-2"
                            >
                                {loading ? "Saving..." : "Save Changes"}
                            </Button>
                        </div>
                    </Form>
                )}
            </Card>
        </Container>
    );
}

export default Profile;
