import React from 'react'
import { Button, Card } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function HotelCard({ hotel, isOwner, onDelete }) {
    return (
        <Card className="card-shadow card-md h-100">
            <Card.Body>
                <Card.Title className="fw-bold">{hotel.name}</Card.Title>
                <Card.Text className="text-muted">{hotel.description}</Card.Text>
                <Card.Text>
                    <small className="text-muted">{hotel.address} • {hotel.phone}</small>
                </Card.Text>
                <div className="d-flex gap-2 mt-2">
                    <Button as={Link} to={`/hotels/${hotel._id}/foods`} variant="outline-danger" size="sm">
                        View menu
                    </Button>
                    {isOwner && (
                        <Button variant="outline-secondary" size="sm" onClick={() => onDelete?.(hotel._id)}>
                            Delete
                        </Button>
                    )}
                </div>
            </Card.Body>
        </Card>

    )
}

export default HotelCard