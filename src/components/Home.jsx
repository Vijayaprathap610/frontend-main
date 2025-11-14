import axios from "axios";
import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import BannerSlider from "../components/BannerSlider";
import HotelCard from "../components/HotelCard";
import FoodCard from "../components/FoodCard";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function Home() {
    const [hotels, setHotels] = useState([]);
    const [foods, setFoods] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // 🔹 Fetch Hotels
                const hotelRes = await axios.get(`${API}/api/hotels/showHotels`);
                setHotels(hotelRes.data?.data || hotelRes.data?.hotels || []);

                // 🔹 Fetch Foods
                const foodRes = await axios.get(`${API}/api/foods/showFoods`);
                setFoods(foodRes.data?.data || foodRes.data?.foods || []);
            } catch (err) {
                console.error("Fetch error:", err);
            }
        };

        fetchData();
    }, []);

    return (
        <Container className="mt-3">
            <BannerSlider />

            {/* 🏨 Hotels Section */}
            <h3 className="mb-3 mt-4 fw-bold">Top Hotels</h3>
            <Row xs={1} md={2} lg={3} className="g-3">
                {Array.isArray(hotels) && hotels.length > 0 ? (
                    hotels.slice(0, 6).map((h) => ( // 👈 Limit to 5 hotels
                        <Col key={h._id}>
                            <HotelCard hotel={h} />
                        </Col>
                    ))
                ) : (
                    <p className="text-center mt-4 text-muted">
                        No hotels available.
                    </p>
                )}
            </Row>

            {/* 🍕 Foods Section */}
            <h3 className="mb-3 mt-5 fw-bold">Popular Dishes</h3>
            <Row xs={2} md={3} lg={4} className="g-3">
                {Array.isArray(foods) && foods.length > 0 ? (
                    foods.slice(0, 8).map((f) => ( // 👈 Limit to 6 foods
                        <Col key={f._id}>
                            <FoodCard food={f} />
                        </Col>
                    ))
                ) : (
                    <p className="text-center mt-4 text-muted">
                        No popular dishes found.
                    </p>
                )}
            </Row>
        </Container>
    );
}

export default Home;
