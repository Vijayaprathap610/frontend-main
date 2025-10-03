import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap';
import BannerSlider from '../components/BannerSlider';
import HotelCard from '../components/HotelCard';


const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

function Home() {
    const [hotels, setHotels] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                const { data } = await axios.get(`${API}/api/hotels/showHotels`);
                setHotels(data);
                 setHotels(Array.isArray(data) ? data : data.hotels || []);
            } catch {
               (err => console.error(err));
            }
        })();
    }, []);

    return (
        <Container className="mt-3">
            <BannerSlider />
            <Row xs={1} md={2} lg={3} className="g-3">
                { Array.isArray (hotels) && hotels.map((h) => (
                    <Col key={h._id}>
                        <HotelCard hotel={h} />
                    </Col>
                ))}
            </Row>
        </Container>

    )
}

export default Home