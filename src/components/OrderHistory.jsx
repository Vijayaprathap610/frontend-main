import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import { toast } from 'react-toastify';
import OrderTracker from '../components/OrderTracker';

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function OrderHistory() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                const { data } = await axios.get(`${API}/api/orders/showOrders`);
                setOrders(data);
            } catch {
                toast.error("Failed to load orders");
            }
        })();
    }, []);

    return (
        <Container className="mt-3">
            <h4>Order history</h4>
            <Row xs={1} md={2} className="g-3 mt-2">
                {orders.map((o) => (
                    <Col key={o._id}><OrderTracker order={o} /></Col>
                ))}
            </Row>
        </Container>

    )
}

export default OrderHistory