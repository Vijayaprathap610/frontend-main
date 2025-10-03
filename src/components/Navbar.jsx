import React, { useContext } from "react";
import { Navbar as RBNavbar, Container, Nav, NavDropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext.jsx";
import { useNotifications } from "../contexts/NotificationContext.jsx";
import { FaHome, FaUtensils, FaBell, FaUserCircle, FaStore, FaListUl, FaTicketAlt, FaMoneyBillWave } from "react-icons/fa";
import NotificationBubble from "../components/NotificationBubble";
import ProfileAvatar from "../components/ProfileAvatar";

function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const { notifications } = useNotifications();
    const navigate = useNavigate();

    const unseenCount = (notifications || []).filter((n) => !n.seen).length;
    const role = user?.role?.toLowerCase();

    return (
        <RBNavbar bg="light" expand="lg" className="mb-3 border-bottom">
            <Container>
                <RBNavbar.Brand as={Link} to="/" className="fw-bold text-danger">
                    Feasto
                </RBNavbar.Brand>
                <RBNavbar.Toggle aria-controls="basic-navbar-nav" />
                <RBNavbar.Collapse id="basic-navbar-nav">
                    {/* Left side links */}
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/" className="d-flex align-items-center gap-2">
                            <FaHome className="nav-icon" /> Home
                        </Nav.Link>
                        <Nav.Link as={Link} to="/hotels" className="d-flex align-items-center gap-2">
                            <FaStore className="nav-icon" /> Hotels
                        </Nav.Link>
                        <Nav.Link as={Link} to="/orders" className="d-flex align-items-center gap-2">
                            <FaListUl className="nav-icon" /> Orders
                        </Nav.Link>
                        <Nav.Link as={Link} to="/coupons" className="d-flex align-items-center gap-2">
                            <FaTicketAlt className="nav-icon" /> Coupons
                        </Nav.Link>
                        {role === "buyer" && (
                            <Nav.Link as={Link} to="/payment" className="d-flex align-items-center gap-2">
                                <FaMoneyBillWave className="nav-icon" /> Payment
                            </Nav.Link>
                        )}
                    </Nav>

                    {/* Right side links */}
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link
                            as={Link}
                            to="/notifications"
                            className="position-relative"
                            aria-label="Notifications"
                        >
                            <FaBell className="nav-icon" />
                            {unseenCount > 0 && <NotificationBubble count={unseenCount} />}
                        </Nav.Link>

                        {user ? (
                            <NavDropdown
                                title={<ProfileAvatar name={user.name} />}
                                id="user-nav-dropdown"
                                align="end"
                            >
                                {role === "buyer" && (
                                    <NavDropdown.Item as={Link} to="/dashboard/buyer">
                                        <FaUtensils className="me-2" /> Buyer dashboard
                                    </NavDropdown.Item>
                                )}

                                {role === "seller" && (
                                    <>
                                        <NavDropdown.Item as={Link} to="/dashboard/seller">
                                            <FaStore className="me-2" /> Seller dashboard
                                        </NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/manage/hotel">
                                            Manage hotel
                                        </NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="/manage/food">
                                            Manage food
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