import axios from "axios";
import React, { useEffect, useState } from "react";
import { Badge, Button, ListGroup, Modal, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function CouponModal({ show, onClose, onApply }) {
    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!show) return;
        (async () => {
            try {
                setLoading(true);
                const { data } = await axios.get(`${API}/api/coupons/showCoupons`);
                setCoupons(data.data || []);
            } catch {
                toast.error("Failed to load coupons");
            } finally {
                setLoading(false);
            }
        })();
    }, [show]);

    return (
        <Modal show={show} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Available Coupons</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {loading ? (
                    <div className="text-center my-3">
                        <Spinner animation="border" variant="danger" />
                        <div className="mt-2 text-muted">Loading coupons...</div>
                    </div>
                ) : Array.isArray(coupons) && coupons.length > 0 ? (
                    <ListGroup>
                        {coupons.map((c) => (
                            <ListGroup.Item
                                key={c._id}
                                className="d-flex justify-content-between align-items-center"
                            >
                                <div>
                                    <div className="fw-semibold">{c.description}</div>
                                    <small className="text-muted d-block">
                                        Code: <span className="fw-bold text-danger">{c.code}</span>
                                    </small>
                                    <small className="text-muted">
                                        Discount: {c.discountPercent}% • Expires:{" "}
                                        {new Date(c.expiresAt).toLocaleDateString()}
                                    </small>
                                </div>
                                <Badge
                                    bg="danger"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => onApply(c)}
                                >
                                    Apply
                                </Badge>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                ) : (
                    <div className="text-center text-muted py-3">
                        No coupons available
                    </div>
                )}
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default CouponModal;
