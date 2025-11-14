import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col, Button, Modal, Form, Spinner, ListGroup } from "react-bootstrap";
import FoodCard from "../components/FoodCard.jsx";
import CouponModal from "../components/CouponModal.jsx";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext.jsx";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function FoodItems() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [hotel, setHotel] = useState(null);
    const [foods, setFoods] = useState([]);
    const [cart, setCart] = useState([]);
    const [coupon, setCoupon] = useState(null);
    const [showCoupons, setShowCoupons] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showCartModal, setShowCartModal] = useState(false);
    const [address, setAddress] = useState({ street: "", city: "", pincode: ""  , number: ""});

    useEffect(() => {
        (async () => {
            try {
                const hotelResp = await axios.get(`${API}/api/hotels/showHotel/${id}`);
                setHotel(hotelResp.data?.data || hotelResp.data);

                const foodsResp = await axios.get(`${API}/api/foods/showFoods?hotelId=${id}`);
                setFoods(foodsResp.data?.data || foodsResp.data || []);
            } catch (err) {
                console.error("Load food items error:", err);
                toast.error("Failed to load menu");
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    // 🔢 Increase Quantity
    const handleIncrease = (foodId) => {
        setCart((prev) =>
            prev.map((item) =>
                item._id === foodId ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    // ➖ Decrease Quantity
    const handleDecrease = (foodId) => {
        setCart((prev) =>
            prev
                .map((item) =>
                    item._id === foodId ? { ...item, quantity: item.quantity - 1 } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const totalAmount = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const discountedTotal = coupon
        ? totalAmount - (totalAmount * coupon.discount) / 100
        : totalAmount;

    const handlePlaceOrder = () => {
        if (!cart.length) return toast.info("Your cart is empty!");
        setShowCartModal(true);
    };

    const confirmOrder = async () => {
        if (!address.street || !address.city || !address.pincode) {
            return toast.warn("Please fill in all address fields");
        }

        try {
            const headers = { Authorization: `Bearer ${user?.token}` };
            const payload = {
                hotelId: id,
                items: cart.map((ci) => ({
                    food: ci._id,
                    name: ci.name,
                    quantity: ci.quantity,
                    price: ci.price,
                })),
                total: discountedTotal,
                paymentMethod: "card",
                deliveryAddress: address,
            };

            const res = await axios.post(`${API}/api/orders/addOrder`, payload, {
                headers,
            });

            const order = res.data?.data;
            toast.success("🎉 Order placed successfully!");
            setCart([]);
            setShowCartModal(false);

            navigate(`/payment/${order._id}`, { state: { order } });
        } catch (err) {
            console.error("Place order error:", err);
            toast.error(err?.response?.data?.message || "Failed to place order");
        }
    };

    if (loading)
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <Spinner animation="border" variant="primary" />
            </div>
        );

    return (
        <Container className="mt-4">
            <h3 className="fw-bold mb-4 text-primary">{hotel?.name || "Menu"}</h3>

            {/* Foods Grid */}
            <Row xs={1} md={2} lg={3} className="g-4">
                {foods.map((f) => (
                    <Col key={f._id}>
                        <FoodCard
                            food={f}
                            onAdd={(item) => {
                                setCart((prev) => {
                                    const idx = prev.findIndex((p) => p._id === item._id);
                                    if (idx >= 0) {
                                        const copy = [...prev];
                                        copy[idx].quantity += 1;
                                        return copy;
                                    }
                                    return [...prev, { ...item, quantity: 1 }];
                                });
                            }}
                        />
                    </Col>
                ))}
            </Row>

            {/* Coupon Modal */}
            <CouponModal
                show={showCoupons}
                onClose={() => setShowCoupons(false)}
                onApply={(c) => {
                    setCoupon(c);
                    setShowCoupons(false);
                }}
            />

            {/* Floating Cart Button */}
            {cart.length > 0 && (
                <div className="fixed-bottom mb-4 d-flex justify-content-center">
                    <Button
                        variant="success"
                        size="lg"
                        className="px-5 rounded-pill shadow-sm"
                        onClick={handlePlaceOrder}
                    >
                        🛒 View Cart ({cart.length}) – ₹{discountedTotal.toFixed(2)}
                    </Button>
                </div>
            )}

            {/* Cart Modal */}
            <Modal
                show={showCartModal}
                onHide={() => setShowCartModal(false)}
                centered
                size="lg"
            >
                <Modal.Header closeButton>
                    <Modal.Title>Your Cart</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <ListGroup variant="flush">
                        {cart.map((item) => (
                            <ListGroup.Item
                                key={item._id}
                                className="d-flex justify-content-between align-items-center"
                            >
                                <div>
                                    <h6 className="mb-1 fw-semibold">{item.name}</h6>
                                    <small className="text-muted">₹{item.price}</small>
                                </div>
                                <div className="d-flex align-items-center">
                                    <Button
                                        variant="outline-danger"
                                        size="sm"
                                        onClick={() => handleDecrease(item._id)}
                                    >
                                        −
                                    </Button>
                                    <span className="mx-3 fw-bold">{item.quantity}</span>
                                    <Button
                                        variant="outline-success"
                                        size="sm"
                                        onClick={() => handleIncrease(item._id)}
                                    >
                                        +
                                    </Button>
                                </div>
                                <div className="text-end fw-bold">
                                    ₹{(item.price * item.quantity).toFixed(2)}
                                </div>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>

                    <hr />
                    <div className="d-flex justify-content-between">
                        <h6>Subtotal:</h6>
                        <span>₹{totalAmount.toFixed(2)}</span>
                    </div>

                    {coupon && (
                        <div className="d-flex justify-content-between text-success">
                            <h6>Coupon ({coupon.code})</h6>
                            <span>-{coupon.discount}%</span>
                        </div>
                    )}

                    <div className="d-flex justify-content-between fw-bold mt-2">
                        <h5>Total:</h5>
                        <h5>₹{discountedTotal.toFixed(2)}</h5>
                    </div>

                    <Button
                        variant="outline-primary"
                        className="mt-3 w-100"
                        onClick={() => setShowCoupons(true)}
                    >
                        🎟 Apply Coupon
                    </Button>

                    <hr className="my-4" />
                    <h6 className="fw-bold mb-3">Delivery Address</h6>
                    <Form>
                        <Form.Group className="mb-2">
                            <Form.Control
                                type="text"
                                placeholder="Street"
                                value={address.street}
                                onChange={(e) =>
                                    setAddress({ ...address, street: e.target.value })
                                }
                            />
                        </Form.Group>
                        <Form.Group className="mb-2">
                            <Form.Control
                                type="text"
                                placeholder="City"
                                value={address.city}
                                onChange={(e) =>
                                    setAddress({ ...address, city: e.target.value })
                                }
                            />
                        </Form.Group>
                        <Form.Group>
                            <Form.Control
                                type="text"
                                placeholder="Pincode"
                                value={address.pincode}
                                onChange={(e) =>
                                    setAddress({ ...address, pincode: e.target.value })
                                }
                            />
                        </Form.Group>

                         <Form.Group>
                            <Form.Control
                                type="text"
                                placeholder="Mobile Number"
                                value={address.number}
                                onChange={(e) =>
                                    setAddress({ ...address, number: e.target.value })
                                }
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowCartModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="success" onClick={confirmOrder}>
                        Proceed to Payment
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
}

export default FoodItems;
