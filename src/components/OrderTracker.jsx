import React from "react";
import { Badge, Card, ListGroup } from "react-bootstrap";

function OrderTracker({ order }) {
    const status = order?.status || "pending";
    const color =
        status === "accepted"
            ? "success"
            : status === "rejected"
                ? "danger"
                : "warning";

    // ✅ Safe address formatting (avoids undefined)
    const addressParts = [];
    if (order?.deliveryAddress?.street) addressParts.push(order.deliveryAddress.street);
    if (order?.deliveryAddress?.city) addressParts.push(order.deliveryAddress.city);
    if (order?.deliveryAddress?.pincode) addressParts.push(order.deliveryAddress.pincode);

    const address = addressParts.length
        ? addressParts.join(", ")
        : "No address provided";

    // ✅ Buyer phone number
    const phoneNumber = order?.deliveryAddress?.number || null;

    const totalItems = order.items?.length || 0;
    const totalPrice =
        order.total ||
        order.items?.reduce((s, i) => s + i.price * (i.quantity || 1), 0);

    return (
        <Card className="shadow-sm border-0 rounded-4">
            <Card.Body>
                <Card.Title className="d-flex justify-content-between align-items-center">
                    <span className="fw-semibold text-primary">
                        Order #{order._id?.slice(-6)}
                    </span>
                    <Badge bg={color} className="px-3 py-2 text-uppercase">
                        {status}
                    </Badge>
                </Card.Title>

                <Card.Text className="text-muted mb-2">
                    {totalItems} item{totalItems !== 1 && "s"} •{" "}
                    {order.paymentMethod || "N/A"}
                </Card.Text>

                {/* ✅ Delivery Address */}
                <div className="small mb-2">
                    <strong>Delivery:</strong> {address}
                    {phoneNumber && (
                        <div className="text-secondary mt-1">
                            <strong>Phone:</strong> {phoneNumber}
                        </div>
                    )}
                </div>

                {/* ✅ Items List */}
                {order.items && (
                    <ListGroup variant="flush" className="small">
                        {order.items.slice(0, 3).map((item, idx) => (
                            <ListGroup.Item
                                key={idx}
                                className="d-flex justify-content-between align-items-center"
                            >
                                <span>{item.name}</span>
                                <span>
                                    ₹{item.price} × {item.quantity}
                                </span>
                            </ListGroup.Item>
                        ))}
                        {order.items.length > 3 && (
                            <ListGroup.Item className="text-center text-muted small">
                                +{order.items.length - 3} more items
                            </ListGroup.Item>
                        )}
                    </ListGroup>
                )}

                <div className="d-flex justify-content-between mt-3">
                    <span className="fw-semibold">Total:</span>
                    <span className="fw-bold text-success">₹{totalPrice}</span>
                </div>
            </Card.Body>
        </Card>
    );
}

export default OrderTracker;