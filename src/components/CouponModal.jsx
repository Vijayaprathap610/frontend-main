import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Badge, Button, ListGroup, Modal } from 'react-bootstrap';
import { toast } from 'react-toastify';

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function CouponModal({ show, onClose, onApply }) {
    const [coupons, setCoupons] = useState([]);

    useEffect(() => {
        if (!show) return;
        (async () => {
            try {
                const { data } = await axios.get(`${API}/api/coupons/showCoupons`);
                setCoupons(data);
            } catch {
                toast.error("Failed to load coupons");
            }
        })();
    }, [show]);

    return (
        <Modal show={show} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>Available coupons</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <ListGroup>
                    {coupons.map((c) => (
                        <ListGroup.Item key={c._id} className="d-flex justify-content-between align-items-center">
                            <div>
                                <div className="fw-semibold">{c.description}</div>
                                <small className="text-muted">
                                    Discount: {c.discountPercent}% • Expires: {new Date(c.expiresAt).toLocaleDateString()}
                                </small>
                            </div>
                            <Badge bg="danger" style={{ cursor: "pointer" }} onClick={() => onApply(c)}>
                                Apply
                            </Badge>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>Close</Button>
            </Modal.Footer>
        </Modal>

    )
}

export default CouponModal