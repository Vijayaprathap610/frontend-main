import React from "react";
import { Button, Card } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx"; 
import { toast } from "react-toastify";

function HotelCard({ hotel, isOwner, onDelete }) {
    const { user } = useAuth(); 
    const navigate = useNavigate();

    const handleViewMenu = () => {
        if (!user) {
            // 🚫 Not logged in → show toast & redirect
            toast.info("Please log in to view the menu.");
            navigate("/login");
        } else {
            // ✅ Logged in → go to menu page
            navigate(`/hotels/${hotel._id}/foods`);
        }
    };

    return (
        <Card className="card-shadow card-md h-100">
            <Card.Body>
                <Card.Title className="fw-bold">{hotel.name}</Card.Title>

                <Card.Text className="text-muted">{hotel.description}</Card.Text>

                <Card.Text>
                    <small className="text-muted">
                        {hotel.address?.street}, {hotel.address?.city} • {hotel.phone}
                    </small>
                </Card.Text>

                <div className="d-flex gap-2 mt-2">
                    <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={handleViewMenu} // 👈 replaced Link with function
                    >
                        View menu
                    </Button>

                    {isOwner && (
                        <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => onDelete?.(hotel._id)}
                        >
                            Delete
                        </Button>
                    )}
                </div>
            </Card.Body>
        </Card>
    );
}

export default HotelCard;
