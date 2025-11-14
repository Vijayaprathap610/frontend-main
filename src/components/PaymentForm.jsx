import axios from "axios";
import React, { useState, useEffect } from "react";
import { Button, Card, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import formatPrice from "../utils/formatPrice.js";
import { useAuth } from "../contexts/AuthContext.jsx";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function PaymentForm({ order, onSuccess }) {
    const { user } = useAuth();

    // ✅ Initialize once — prevents reset on re-render
    const [method, setMethod] = useState(() => order?.paymentMethod || "cod");

    const [coupon, setCoupon] = useState("");
    const [discount, setDiscount] = useState(0);
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [couponData, setCouponData] = useState(null);
    const [loading, setLoading] = useState(false);

    const [cardDetails, setCardDetails] = useState({
        number: "",
        name: "",
        expiry: "",
        cvv: "",
    });
    const [upiId, setUpiId] = useState("");
    const [bank, setBank] = useState("");

    const amount = order?.total || 0;
    const finalAmount = Math.max(amount - discount, 0);

    // ✅ Only sync if no method selected yet
    useEffect(() => {
        if (!method && order?.paymentMethod) {
            setMethod(order.paymentMethod);
        }
    }, [order]);

    // 🔹 Apply coupon via backend
    const applyCoupon = async () => {
        const code = coupon.trim().toUpperCase();
        if (!code) return toast.error("Enter a coupon code");

        try {
            setLoading(true);
            const res = await axios.get(
                `${API}/api/coupons/showCoupon/${encodeURIComponent(code)}`
            );
            const data = res.data?.data;

            if (!res.data.success || !data) {
                toast.error(res.data?.message || "Invalid or expired coupon");
                resetCoupon();
                return;
            }

            const discountValue =
                typeof data.discountPercent === "number"
                    ? (amount * data.discountPercent) / 100
                    : data.discountAmount || 0;

            setDiscount(discountValue);
            setAppliedCoupon(data.code);
            setCouponData(data);

            toast.success(
                `🎉 ${data.discountPercent}% off applied! You saved ${formatPrice(
                    discountValue
                )}`
            );
        } catch (err) {
            console.error("Coupon validation error:", err?.response?.data ?? err);
            toast.error(err?.response?.data?.message || "❌ Invalid or expired coupon");
            resetCoupon();
        } finally {
            setLoading(false);
        }
    };

    const resetCoupon = () => {
        setDiscount(0);
        setAppliedCoupon(null);
        setCouponData(null);
        setCoupon("");
    };

    // 🔹 Validate payment inputs
    const validatePayment = () => {
        if (method === "card") {
            const { number, name, expiry, cvv } = cardDetails;
            if (!/^\d{16}$/.test(number)) return "Card number must be 16 digits.";
            if (!name.trim()) return "Cardholder name is required.";
            if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) return "Expiry must be MM/YY.";
            if (!/^\d{3}$/.test(cvv)) return "CVV must be 3 digits.";
        } else if (method === "upi" && !/^[\w.-]+@[\w.-]+$/.test(upiId)) {
            return "Enter a valid UPI ID (e.g., user@upi).";
        } else if (method === "netbanking" && !bank.trim()) {
            return "Please select your bank.";
        }
        return null;
    };

    // 🔹 Handle payment submission
    const handlePay = async (e) => {
        e.preventDefault();
        if (!order?._id) return toast.error("Order not found. Please try again.");

        const validationError = validatePayment();
        if (validationError) return toast.error(validationError);

        setLoading(true);
        try {
            const headers = { Authorization: `Bearer ${user?.token}` };

            const payload = {
                orderId: order._id,
                method,
                amount: finalAmount,
                couponCode: appliedCoupon || null,
                couponId: couponData?._id || null,
                paymentDetails:
                    method === "card"
                        ? cardDetails
                        : method === "upi"
                            ? { upiId }
                            : method === "netbanking"
                                ? { bank }
                                : {},
            };

            console.debug("Sending payment payload:", payload);

            const res = await axios.post(`${API}/api/payments/addPayment`, payload, {
                headers,
            });

            toast.success(res.data?.message || "✅ Payment successful");
            onSuccess?.();
        } catch (err) {
            console.error("Payment error:", err?.response?.data ?? err);
            toast.error(err?.response?.data?.message || "Payment failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="shadow-sm border-0 p-4 rounded-4">
            <Card.Body>
                <h5 className="mb-3">
                    Pay {formatPrice(finalAmount)}{" "}
                    {discount > 0 && (
                        <small className="text-success ms-2">
                            (Saved {formatPrice(discount)})
                        </small>
                    )}
                </h5>

                <Form onSubmit={handlePay}>
                    {/* Payment Method */}
                    <Form.Group className="mb-3">
                        <Form.Label>Payment Method</Form.Label>
                        <Form.Select
                            value={method}
                            onChange={(e) => setMethod(e.target.value)}
                            disabled={loading}
                        >
                            <option value="cod">Cash on Delivery</option>
                            <option value="card">Card</option>
                            <option value="upi">UPI</option>
                            <option value="netbanking">Net Banking</option>
                        </Form.Select>
                    </Form.Group>

                    {/* Dynamic Inputs */}
                    {method === "card" && (
                        <div className="border p-3 rounded mb-3 bg-light">
                            <Form.Group className="mb-2">
                                <Form.Label>Card Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    maxLength="16"
                                    value={cardDetails.number}
                                    onChange={(e) =>
                                        setCardDetails({
                                            ...cardDetails,
                                            number: e.target.value.replace(/\s+/g, ""),
                                        })
                                    }
                                    placeholder="1234567812345678"
                                />
                            </Form.Group>
                            <Form.Group className="mb-2">
                                <Form.Label>Cardholder Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={cardDetails.name}
                                    onChange={(e) =>
                                        setCardDetails({
                                            ...cardDetails,
                                            name: e.target.value,
                                        })
                                    }
                                    placeholder="Vijay K"
                                />
                            </Form.Group>
                            <div className="d-flex gap-2">
                                <Form.Group className="flex-fill">
                                    <Form.Label>Expiry (MM/YY)</Form.Label>
                                    <Form.Control
                                        type="text"
                                        maxLength="5"
                                        value={cardDetails.expiry}
                                        onChange={(e) =>
                                            setCardDetails({
                                                ...cardDetails,
                                                expiry: e.target.value,
                                            })
                                        }
                                        placeholder="09/27"
                                    />
                                </Form.Group>
                                <Form.Group className="flex-fill">
                                    <Form.Label>CVV</Form.Label>
                                    <Form.Control
                                        type="password"
                                        maxLength="3"
                                        value={cardDetails.cvv}
                                        onChange={(e) =>
                                            setCardDetails({
                                                ...cardDetails,
                                                cvv: e.target.value,
                                            })
                                        }
                                        placeholder="123"
                                    />
                                </Form.Group>
                            </div>
                        </div>
                    )}

                    {method === "upi" && (
                        <Form.Group className="mb-3">
                            <Form.Label>UPI ID</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="example@upi"
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                            />
                        </Form.Group>
                    )}

                    {method === "netbanking" && (
                        <Form.Group className="mb-3">
                            <Form.Label>Select Bank</Form.Label>
                            <Form.Select
                                value={bank}
                                onChange={(e) => setBank(e.target.value)}
                            >
                                <option value="">Choose Bank</option>
                                <option value="SBI">State Bank of India</option>
                                <option value="HDFC">HDFC Bank</option>
                                <option value="ICICI">ICICI Bank</option>
                                <option value="Axis">Axis Bank</option>
                            </Form.Select>
                        </Form.Group>
                    )}

                    {/* Coupon Code */}
                    <Form.Group className="mb-3">
                        <Form.Label>Coupon Code</Form.Label>
                        <div className="d-flex gap-2">
                            <Form.Control
                                type="text"
                                value={coupon}
                                onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                                placeholder="Enter coupon (e.g., FEASTO10)"
                                disabled={loading || !!appliedCoupon}
                            />
                            {!appliedCoupon ? (
                                <Button
                                    variant="outline-success"
                                    type="button"
                                    disabled={!coupon || loading}
                                    onClick={applyCoupon}
                                >
                                    {loading ? (
                                        <Spinner size="sm" animation="border" />
                                    ) : (
                                        "Apply"
                                    )}
                                </Button>
                            ) : (
                                <Button
                                    variant="outline-danger"
                                    type="button"
                                    onClick={resetCoupon}
                                >
                                    Remove
                                </Button>
                            )}
                        </div>
                        {appliedCoupon && couponData && (
                            <small className="text-success">
                                Applied: {couponData.code} — {couponData.discountPercent}%
                            </small>
                        )}
                    </Form.Group>

                    {/* Pay Button */}
                    <Button type="submit" variant="danger" className="w-100" disabled={loading}>
                        {loading ? (
                            <>
                                <Spinner animation="border" size="sm" /> Processing...
                            </>
                        ) : (
                            `Pay ${formatPrice(finalAmount)}`
                        )}
                    </Button>
                </Form>
            </Card.Body>
        </Card>
    );
}

export default PaymentForm;
