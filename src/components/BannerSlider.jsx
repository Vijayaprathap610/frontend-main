import React from 'react'
import { Carousel } from 'react-bootstrap'

function BannerSlider() {
    return (
        <Carousel className="shadow-sm rounded">
            <Carousel.Item>
                <img className="d-block w-100" src="https://picsum.photos/1200/300?food1" alt="Delicious 1" />
                <Carousel.Caption><h5>Order from top restaurants</h5></Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img className="d-block w-100" src="https://picsum.photos/1200/300?food2" alt="Delicious 2" />
                <Carousel.Caption><h5>Exclusive coupons and deals</h5></Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <img className="d-block w-100" src="https://picsum.photos/1200/300?food3" alt="Delicious 3" />
                <Carousel.Caption><h5>Fast delivery to your door</h5></Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    )
}

export default BannerSlider