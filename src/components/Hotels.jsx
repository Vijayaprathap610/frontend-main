import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Col, Container, Form, InputGroup, Row, Spinner, Pagination, } from "react-bootstrap";
import HotelCard from "../components/HotelCard";
import { useAuth } from "../contexts/AuthContext.jsx";

const API = import.meta.env.VITE_API_URL || "https://food-backend-44sv.onrender.com";

function Hotels() {
    const { user } = useAuth();
    const [hotels, setHotels] = useState([]);
    const [q, setQ] = useState("");
    const [loading, setLoading] = useState(false);

    // pagination
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const limit = 12;

    // debounce ref
    const debounceRef = useRef(null);

    async function load(keyword = "", p = 1) {
        try {
            setLoading(true);
            const res = await axios.get(
                `${API}/api/hotels/showHotels?keyword=${encodeURIComponent(
                    keyword
                )}&page=${p}&limit=${limit}`
            );
            // backend responds: { success: true, data: hotelsArray, pagination: { total, page, pages } }
            const payload = res.data || {};
            setHotels(payload.data || []);
            if (payload.pagination) {
                setPage(payload.pagination.page || p);
                setPages(payload.pagination.pages || 1);
            } else {
                setPage(p);
                setPages(1);
            }
        } catch (err) {
            console.error("Load hotels error:", err);
            toast.error("Failed to load hotels");
            setHotels([]);
            setPages(1);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        // load initially
        load("", 1);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // debounce search: when q changes, wait 300ms then fetch
    useEffect(() => {
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            load(q, 1);
        }, 300);
        return () => clearTimeout(debounceRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [q]);

    // when page changes, load that page with current keyword
    useEffect(() => {
        load(q, page);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page]);

    async function deleteHotel(id) {
        try {
            await axios.delete(`${API}/api/hotels/eraseHotel/${id}`);
            toast.success("Hotel deleted");
            // remove from current list without re-fetch (simple)
            setHotels((prev) => prev.filter((h) => h._id !== id));
        } catch (err) {
            console.error("Delete hotel failed:", err);
            toast.error("Delete failed");
        }
    }

    // helper for owner check (owner may be populated object or id)
    const ownerIdOf = (h) => {
        if (!h) return null;
        if (typeof h.owner === "string") return h.owner;
        if (typeof h.owner === "object") return h.owner._id || null;
        return null;
    };

    // render pagination (simple)
    function renderPagination() {
        if (pages <= 1) return null;
        const items = [];
        for (let i = 1; i <= pages; i++) {
            items.push(
                <Pagination.Item key={i} active={i === page} onClick={() => setPage(i)}>
                    {i}
                </Pagination.Item>
            );
        }
        return <Pagination className="justify-content-center mt-3">{items}</Pagination>;
    }

    return (
        <Container className="mt-3">
            <InputGroup className="mb-4">
                <InputGroup.Text>Search</InputGroup.Text>
                <Form.Control
                    placeholder="Find hotels..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />
            </InputGroup>

            {loading ? (
                <div className="text-center py-5">
                    <Spinner animation="border" variant="danger" />
                </div>
            ) : Array.isArray(hotels) && hotels.length > 0 ? (
                <>
                    <Row xs={1} md={2} lg={3} className="g-3">
                        {hotels.map((h) => {
                            const ownerId = ownerIdOf(h);
                            const isOwner = user?.role === "seller" && user?._id === ownerId;
                            return (
                                <Col key={h._id}>
                                    <HotelCard hotel={h} isOwner={isOwner} onDelete={deleteHotel} />
                                </Col>
                            );
                        })}
                    </Row>
                    {renderPagination()}
                </>
            ) : (
                <div className="text-center text-muted py-5">No hotels found</div>
            )}
        </Container>
    );
}

export default Hotels;
