import React from 'react'
import { Badge, Button, Container, ListGroup } from 'react-bootstrap';
import { useNotifications } from '../contexts/NotificationContext';

function Notifications() {
    const { notifications, markSeen } = useNotifications();

    return (
        <Container className="mt-3">
            <h4>Notifications</h4>
            <ListGroup className="mt-2">
                {notifications.map((n) => (
                    <ListGroup.Item key={n._id} className="d-flex justify-content-between align-items-center">
                        <div>
                            <div className="fw-semibold">
                                {n.title} <Badge bg="secondary" className="ms-2">{n.type}</Badge>
                            </div>
                            <small className="text-muted">{n.message}</small>
                        </div>
                        {!n.seen && <Button size="sm" variant="outline-danger" onClick={() => markSeen(n._id)}>Mark seen</Button>}
                    </ListGroup.Item>
                ))}
            </ListGroup>
        </Container>

    )
}

export default Notifications