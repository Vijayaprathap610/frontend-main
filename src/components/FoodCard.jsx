import React from "react";
import { Badge, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { toast } from "react-toastify";
import formatPrice from "../utils/formatPrice.js";

function FoodCard({ food, onAdd }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAdd = () => {
    if (!user) {
      // 🚫 Not logged in → redirect to login
      toast.info("Please log in to order food.");
      navigate("/login");
      return;
    }

    if (user.role === "seller") {
      // 🚫 Sellers cannot order
      toast.warning("Sellers cannot order food. Only buyers can place orders.");
      return;
    }

    // ✅ Buyer → can add to cart / order
    onAdd?.(food);
  };

  // disable button if food unavailable OR user is seller
  const isDisabled = !food.available || user?.role === "seller";

  return (
    <Card className="card-shadow card-sm h-100">
      {food.image && (
        <Card.Img
          variant="top"
          src={food.image}
          style={{ height: 160, objectFit: "cover" }}
        />
      )}
      <Card.Body>
        <Card.Title className="fw-semibold d-flex justify-content-between align-items-center">
          <span>{food.name}</span>
          <Badge bg={food.available ? "success" : "secondary"}>
            {food.available ? "Available" : "Unavailable"}
          </Badge>
        </Card.Title>

        <Card.Text className="text-muted">{food.description}</Card.Text>

        <div className="d-flex justify-content-between align-items-center mt-2">
          <span className="fw-bold">{formatPrice(food.price)}</span>

          <Button
            variant="danger"
            size="sm"
            disabled={isDisabled}
            onClick={handleAdd}
          >
            Add
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default FoodCard;
