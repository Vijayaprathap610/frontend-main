import React from 'react'
import { Container } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import PaymentForm from '../components/PaymentForm';

function Payment() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const order = state?.order;

    if (!order) {
        toast.info("No order in context");
        navigate("/");
        return null;
    }


    return (
        <Container className="mt-3">
            <h4>Payment</h4>
            <PaymentForm order={order} onSuccess={() => navigate("/orders")} />
        </Container>

    )
}

export default Payment