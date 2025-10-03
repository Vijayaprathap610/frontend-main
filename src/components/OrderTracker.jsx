import React from 'react'
import { Badge, Card } from 'react-bootstrap';

function OrderTracker({ order }) {
    const status = order?.status || "pending";
    const color = status === "accepted" ? "success" : status === "rejected" ? "danger" : "warning";

    return (
        <Card className="card-shadow card-md">
            <Card.Body>
                <Card.Title className="d-flex justify-content-between">
                    <span>Order #{order._id?.slice(-6)}</span>
                    <Badge bg={color} className="text-uppercase">{status}</Badge>
                </Card.Title>
                <Card.Text className="text-muted">
                    {order.items?.length} items • {order.paymentMethod} • {order.deliveryAddress}
                </Card.Text>
            </Card.Body>
        </Card>

    )
}

export default OrderTracker