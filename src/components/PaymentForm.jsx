import axios from 'axios';
import React, { useState } from 'react'
import { Button, Card, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import formatPrice from '../utils/formatPrice.js';


const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function PaymentForm({ order, onSuccess }) {
    const [method, setMethod] = useState(order?.paymentMethod || "cod");
    const amount = order?.total || 0;

    async function handlePay(e) {
        e.preventDefault();
        try {
            await axios.post(`${API}/api/payments/addPayment`, {
                orderId: order._id,
                method,
                amount
            });
            toast.success("Payment successful");
            onSuccess?.();
        } catch (err) {
            toast.error(err?.response?.data?.message || "Payment failed");
        }
    }

    return (
        <Card className="card-shadow card-md">
            <Card.Body>
                <h5 className="mb-3">Pay {formatPrice(amount)}</h5>
                <Form onSubmit={handlePay}>
                    <Form.Group className="mb-3">
                        <Form.Label>Payment method</Form.Label>
                        <Form.Select value={method} onChange={(e) => setMethod(e.target.value)}>
                            <option value="cod">Cash on Delivery</option>
                            <option value="card">Card</option>
                            <option value="upi">UPI</option>
                            <option value="netbanking">Net Banking</option>
                        </Form.Select>
                    </Form.Group>
                    <Button type="submit" variant="danger">Pay now</Button>
                </Form>
            </Card.Body>
        </Card>

    )
}

export default PaymentForm