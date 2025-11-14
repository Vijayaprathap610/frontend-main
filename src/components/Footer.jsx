import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, } from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-dark text-light pt-5 pb-3 mt-5">
            <Container>
                <Row className="gy-4">
                    {/* Brand + About */}
                    <Col md={4}>
                        <h4 className="fw-bold text-danger mb-3 d-flex align-items-center gap-2">
                            <img
                                src="/images/feasto-logo.png"
                                alt="Feasto Logo"
                                height="58"
                                width="58"
                                className="rounded-circle shadow-sm"
                            />
                        </h4>

                        <h4 className="fw-bold text-danger mb-3">Feasto</h4>

                        <p className="text-light">
                            Feasto brings your favorite meals right to your door — fast,
                            fresh, and affordable. Discover top restaurants and taste happiness
                            in every bite!
                        </p>
                    </Col>

                    {/* Quick Links */}
                    <Col md={4}>
                        <h5 className="fw-semibold mb-3">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="/" className="text-light text-decoration-none">Home</a></li>
                            <li><a href="/hotels" className="text-light text-decoration-none">Hotels</a></li>
                            <li><a href="/orders" className="text-light text-decoration-none">Orders</a></li>
                            <li><a href="/coupons" className="text-light text-decoration-none">Coupons</a></li>
                            <li><a href="/contact" className="text-light text-decoration-none">Contact Us</a></li>
                        </ul>
                    </Col>

                    {/* Contact Info */}
                    <Col md={4}>
                        <h5 className="fw-semibold mb-3">Get in Touch</h5>
                        <p className="mb-1">
                            <FaMapMarkerAlt className="me-2" /> Villupuram, Tamil Nadu, India
                        </p>
                        <p className="mb-1">
                            <FaPhoneAlt className="me-2" /> +91 9585718894
                        </p>
                        <p>
                            <FaEnvelope className="me-2" /> support@feasto.com
                        </p>
                        <div className="d-flex gap-3 mt-3">
                            <a href="#" className="text-light fs-5"><FaFacebookF /></a>
                            <a href="#" className="text-light fs-5"><FaInstagram /></a>
                            <a href="#" className="text-light fs-5"><FaTwitter /></a>
                            <a href="#" className="text-light fs-5"><FaLinkedinIn /></a>
                        </div>
                    </Col>
                </Row>

                <hr className="border-secondary mt-4" />

                {/* Bottom Bar */}
                <div className="text-center text-muted small">
                    © {new Date().getFullYear()} <span className="text-danger fw-bold">Feasto</span>. All rights reserved.
                </div>
            </Container>
        </footer>
    );
}

export default Footer;
