import React from "react";
import { Carousel } from "react-bootstrap";

function BannerSlider() {
  const banners = [
    {
      img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80",
      caption: "Order from Top Restaurants Near You",
    },
    {
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
      caption: "Delicious Meals, Freshly Prepared",
    },
    {
      img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80",
      caption: "Savor Every Bite with Feasto",
    },
    {
      img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
      caption: "Fast Delivery Right to Your Doorstep",
    },
    {
      img: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=1200&q=80",
      caption: "Discover New Flavors & Cuisines",
    },
    {
      img: "https://images.unsplash.com/photo-1615719413546-198b25453f85?auto=format&fit=crop&w=1200&q=80",
      caption: "Feasto — Taste the Joy of Food",
    },
    {
      img: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=1200&q=80",
      caption: "Exclusive Coupons & Great Deals",
    },
    {
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80",
      caption: "Your Favorite Meals, One Tap Away",
    },
    {
      img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80",
      caption: "Fresh Ingredients. Fast Delivery."
    }
  ];

  return (
    <Carousel fade interval={2500} className="shadow-sm rounded-4 overflow-hidden">
      {banners.map((banner, idx) => (
        <Carousel.Item key={idx}>
          <img
            className="d-block w-100"
            src={banner.img}
            alt={`Slide ${idx + 1}`}
            style={{ height: "320px", objectFit: "cover" }}
          />
          <Carousel.Caption className="bg-dark bg-opacity-50 rounded-3 py-2 px-3">
            <h5 className="text-white fw-semibold">{banner.caption}</h5>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default BannerSlider;
