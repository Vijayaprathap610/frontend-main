import React from "react";
import { Navbar as RBNavbar, Container, Nav, NavDropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useNotifications } from "../contexts/NotificationContext.jsx";
import { FaHome, FaUtensils, FaBell, FaUserCircle, FaStore, FaListUl, FaTicketAlt, } from "react-icons/fa";
import NotificationBubble from "../components/NotificationBubble";
import ProfileAvatar from "../components/ProfileAvatar";

function Navbar() {
    const { user, logout } = useAuth();
    const { notifications } = useNotifications();
    const navigate = useNavigate();

    const unseenCount = (notifications || []).filter((n) => !n.seen).length;
    const role = user?.role?.toLowerCase();

    return (
        <RBNavbar bg="light" expand="lg" className="mb-3 border-bottom shadow-sm fixed-navbar">
            <Container>
                <RBNavbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center gap-2">
                    <img
                        src="/images/feasto-logo.png"
                        alt="Feasto Logo"
                        height="55"
                        width="55"
                        className="rounded-circle shadow-sm "
                    />
                    <span className="text-danger fs-4">Feasto</span>
                </RBNavbar.Brand>

                <RBNavbar.Toggle aria-controls="basic-navbar-nav" />
                <RBNavbar.Collapse id="basic-navbar-nav">
                    {/* Left side links */}
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/" className="d-flex align-items-center gap-2">
                            <FaHome /> Home
                        </Nav.Link>

                        <Nav.Link as={Link} to="/hotels" className="d-flex align-items-center gap-2">
                            <FaStore /> Hotels
                        </Nav.Link>

                        <Nav.Link as={Link} to="/orders" className="d-flex align-items-center gap-2">
                            <FaListUl /> Orders
                        </Nav.Link>

                        <Nav.Link as={Link} to="/coupons" className="d-flex align-items-center gap-2">
                            <FaTicketAlt /> Coupons
                        </Nav.Link>

                    </Nav>

                    {/* Right side links */}
                    <Nav className="ms-auto align-items-center">
                        {/* Notifications */}
                        <Nav.Link
                            as={Link}
                            to="/notifications"
                            className="position-relative"
                            aria-label="Notifications"
                        >
                            <FaBell />
                            {unseenCount > 0 && <NotificationBubble count={unseenCount} />}
                        </Nav.Link>

                        {/* Authenticated user menu */}
                        {user ? (
                            <NavDropdown
                                title={<ProfileAvatar name={user.name} />}
                                id="user-nav-dropdown"
                                align="end"
                            >
                                {role === "buyer" && (
                                    <NavDropdown.Item as={Link} to="/dashboard/buyer">
                                        <FaUtensils className="me-2" /> Buyer Dashboard
                                    </NavDropdown.Item>
                                )}

                                {role === "seller" && (
                                    <>
                                        <NavDropdown.Item as={Link} to="/dashboard/seller">
                                            <FaStore className="me-2" /> Seller Dashboard
                                        </NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/manage/hotel">
                                            Manage Hotel
                                        </NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/manage/food">
                                            Manage Food
                                        </NavDropdown.Item>
                                    </>
                                )}

                                <NavDropdown.Item as={Link} to="/profile">
                                    <FaUserCircle className="me-2" /> Profile
                                </NavDropdown.Item>

                                <NavDropdown.Divider />

                                <NavDropdown.Item
                                    onClick={() => {
                                        logout();
                                        navigate("/");
                                    }}
                                >
                                    Logout
                                </NavDropdown.Item>
                            </NavDropdown>
                        ) : (
                            // Guest Links
                            <>
                                <Nav.Link as={Link} to="/login">
                                    Login
                                </Nav.Link>
                                <Nav.Link as={Link} to="/register">
                                    Register
                                </Nav.Link>
                            </>
                        )}
                    </Nav>
                </RBNavbar.Collapse>
            </Container>
        </RBNavbar>
    );
}

export default Navbar;
