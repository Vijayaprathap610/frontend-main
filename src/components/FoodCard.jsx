import React from 'react'
import { Badge, Button, Card } from 'react-bootstrap';
import formatPrice  from '../utils/formatPrice.js';

function FoodCard({ food, onAdd }) {
  return (
    <Card className="card-shadow card-sm h-100">
      {food.image && <Card.Img variant="top" src={food.image} style={{ height: 160, objectFit: "cover" }} />}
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
            disabled={!food.available}
            onClick={() => onAdd?.(food)}
          >
            Add
          </Button>
        </div>
      </Card.Body>
    </Card>

  )
}

export default FoodCard