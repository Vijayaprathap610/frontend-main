import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { toast } from "react-toastify";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        try {
            const user = await login(form.email, form.password);

            if (user?.role === "seller") {
                navigate("/dashboard/seller");
            } else if (user?.role === "buyer") {
                navigate("/dashboard/buyer");
            } else {
                navigate("/");
            }
        } catch {
            toast.error("Login failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Container>
            <Row className="justify-content-center mt-5">
                <Col md={6} lg={5}>
                    <Card className="card-shadow card-md p-3">
                        <Card.Body>
                            <h3 className="mb-3 fw-bold text-danger">Welcome to Feasto </h3>
                            <h5 className="mb-3 fw-bold text-primary">Login</h5>
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        value={form.email}
                                        onChange={(e) =>
                                            setForm({ ...form, email: e.target.value })
                                        }
                                        required
                                    />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        value={form.password}
                                        onChange={(e) =>
                                            setForm({ ...form, password: e.target.value })
                                        }
                                        required
                                    />
                                </Form.Group>
                                <Button
                                    type="submit"
                                    variant="primary"
                                    disabled={loading}
                                    className="w-100 fw-semibold"
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Login;


