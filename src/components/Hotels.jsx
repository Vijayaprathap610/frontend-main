import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import { Col, Container, Form, InputGroup, Row } from 'react-bootstrap';
import HotelCard from '../components/HotelCard';
import { AuthContext } from '../contexts/AuthContext.jsx';

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function Hotels() {
    const { user } = useContext(AuthContext);
    const [hotels, setHotels] = useState([]);
    const [q, setQ] = useState("");

    async function load() {
        try {
            const { data } = await axios.get(`${API}/api/hotels/showHotels`);
            setHotels(data);
            const hotelList = Array.isArray(data) ? data : data.hotels;
            setHotels(Array.isArray(hotelList) ? hotelList : []);
        } catch {
            toast.error("Failed to load hotels");
        }
    }

    async function deleteHotel(id) {
        try {
            await axios.delete(`${API}/api/hotels/eraseHotel/${id}`);
            toast.success("Hotel deleted");
            setHotels((prev) => prev.filter((h) => h._id !== id));
        } catch {
            toast.error("Delete failed");
        }
    }

    useEffect(() => { load(); }, []);

    const filteredHotels = Array.isArray(hotels)
        ? hotels.filter(h => h.rating >= 4)
        : [];

    return (
        <Container className="mt-3">
            <InputGroup className="mb-3">
                <InputGroup.Text>Search</InputGroup.Text>
                <Form.Control placeholder="Find hotels..." value={q} onChange={(e) => setQ(e.target.value)} />
            </InputGroup>
            <Row xs={1} md={2} lg={3} className="g-3">
                {filteredHotels.map((h) => (
                    <Col key={h._id}>
                        <HotelCard hotel={h} isOwner={user?.role === "seller" && user?._id === h.owner} onDelete={deleteHotel} />
                    </Col>
                ))}
            </Row>
        </Container>

    )
}

export default Hotels