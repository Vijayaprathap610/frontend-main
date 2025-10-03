import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Button, Card, Container, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function Profile() {
    const [form, setForm] = useState({ name: "", mobile: "" });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const { data } = await axios.get(`${API}/api/users/showUser/${id}`);
                setForm({ name: data.name || "", mobile: data.mobile || "" });
            } catch {
                toast.error("Failed to load profile");
            }
        })();
    }, []);

    async function save(e) {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.put(`${API}/api/users/editUser/${id}`, form);
            toast.success("Profile updated");
        } catch {
            toast.error("Update failed");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Container className="mt-3">
            <Card className="card-shadow card-md p-3">
                <h5>Edit profile</h5>
                <Form onSubmit={save}>
                    <Form.Group className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Mobile</Form.Label>
                        <Form.Control
                            value={form.mobile}
                            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                            required
                        />
                    </Form.Group>
                    <Button type="submit" variant="danger" disabled={loading}>
                        {loading ? "Saving..." : "Save"}
                    </Button>
                </Form>
            </Card>
        </Container>

    )
}

export default Profile