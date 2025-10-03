import React, { useContext, useEffect, useMemo, useState } from 'react'
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import FoodCard from "../components/FoodCard";
import CouponModal from "../components/CouponModal";
import formatPrice  from "../utils/formatPrice.js";
import { toast } from "react-toastify";
import { AuthContext } from "../contexts/AuthContext.jsx";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function FoodItems() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [hotel, setHotel] = useState(null);
    const [foods, setFoods] = useState([]);
    const [cart, setCart] = useState([]);
    const [address, setAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [coupon, setCoupon] = useState(null);
    const [showCoupons, setShowCoupons] = useState(false);

    useEffect(() => {
        (async () => {
            try {
                const [hRes, fRes] = await Promise.all([
                    axios.get(`${API}/api/hotels/showHotel/${id}`),
                    axios.get(`${API}/api/foods/showFood/${id}`)
                ]);
                setHotel(hRes.data);
                setFoods(fRes.data);
            } catch {
                toast.error("Failed to load menu");
            }
        })();
    }, [id]);

    function addToCart(food) {
        setCart((prev) => {
            const existing = prev.find((i) => i.foodId === food._id);
            if (existing) {
                return prev.map((i) =>
                    i.foodId === food._id ? { ...i, qty: i.qty + 1 } : i
                );
            }
            return [...prev, { foodId: food._id, name: food.name, price: food.price, qty: 1 }];
        });
    }

    function removeFromCart(foodId) {
        setCart((prev) => prev.filter((i) => i.foodId !== foodId));
    }

    const subtotal = useMemo(
        () => cart.reduce((sum, i) => sum + i.price * i.qty, 0),
        [cart]
    );
    const discount = coupon ? (subtotal * coupon.discountPercent) / 100 : 0;
    const total = Math.max(subtotal - discount, 0);

    async function placeOrder() {
        if (!user) {
            toast.info("Please login to place order");
            return navigate("/login");
        }
        if (!address) return toast.warn("Enter delivery address");
        if (cart.length === 0) return toast.warn("Add items");

        try {
            const { data } = await axios.post(`${API}/api/orders/addOrder`, {
                hotelId: id,
                items: cart.map((i) => ({ foodId: i.foodId, qty: i.qty })),
                total,
                paymentMethod,
                couponId: coupon?._id || null,
                deliveryAddress: address
            });
            toast.success("Order placed");
            navigate("/payment", { state: { order: data } });
        } catch (err) {
            toast.error(err?.response?.data?.message || "Order failed");
        }
    }

    return (
        <Container className="mt-3">
            <h4 className="mb-2">{hotel?.name}</h4>
            <p className="text-muted">{hotel?.description}</p>

            <Row xs={2} md={3} lg={4} className="g-3">
                {foods.map((f) => (
                    <Col key={f._id}>
                        <FoodCard food={f} onAdd={addToCart} />
                    </Col>
                ))}
            </Row>

            <Row className="mt-4">
                <Col md={6}>
                    <Card className="card-shadow p-3">
                        <h5 className="mb-3">Your cart</h5>
                        {cart.length === 0 ? (
                            <p className="text-muted">No items added</p>
                        ) : (
                            <>
                                {cart.map((i) => (
                                    <div key={i.foodId} className="d-flex justify-content-between align-items-center mb-2">
                                        <span>{i.name} × {i.qty}</span>
                                        <div className="d-flex align-items-center gap-2">
                                            <span>{formatPrice(i.price * i.qty)}</span>
                                            <Button size="sm" variant="outline-secondary" onClick={() => removeFromCart(i.foodId)}>Remove</Button>
                                        </div>
                                    </div>
                                ))}
                                <hr />
                                <div className="d-flex justify-content-between">
                                    <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <span>Discount</span><span>- {formatPrice(discount)}</span>
                                </div>
                                <div className="d-flex justify-content-between fw-bold">
                                    <span>Total</span><span>{formatPrice(total)}</span>
                                </div>
                                <div className="d-flex gap-2 mt-3">
                                    <Button variant="outline-danger" onClick={() => setShowCoupons(true)}>Apply coupon</Button>
                                </div>
                            </>
                        )}
                    </Card>
                </Col>
                <Col md={6}>
                    <Card className="card-shadow p-3">
                        <h5 className="mb-3">Checkout</h5>
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>Delivery address</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    rows={3}
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Payment method</Form.Label>
                                <Form.Select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                                    <option value="cod">Cash on Delivery</option>
                                    <option value="card">Card</option>
                                    <option value="upi">UPI</option>
                                    <option value="netbanking">Net Banking</option>
                                </Form.Select>
                            </Form.Group>
                            <Button variant="danger" onClick={placeOrder}>Place order</Button>
                        </Form>
                    </Card>
                </Col>
            </Row>

            <CouponModal
                show={showCoupons}
                onClose={() => setShowCoupons(false)}
                onApply={(c) => { setCoupon(c); setShowCoupons(false); }}
            />
        </Container>


    )
}

export default FoodItems