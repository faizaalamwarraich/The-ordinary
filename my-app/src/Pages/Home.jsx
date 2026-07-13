import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./Styles/Home.css";

import slider1 from "../Component/Assets/slider1.jpg";
import slider2 from "../Component/Assets/slider2.jpg";
import slider3 from "../Component/Assets/slider3.jpg";

import bodyHairCategory from "../Component/Assets/bodyHair.png";
import setsCategory from "../Component/Assets/sets.png";
import skincareCategory from "../Component/Assets/skincare.png";

import userImage from "../Component/Assets/user.png";

const Home = () => {
  const [menu, setMenu] = useState(null);
  const navigate = useNavigate();
  const images = [slider1, slider2, slider3];

  const [featuredProducts, setFeaturedProducts] = useState({
    skincare: null,
    hair_body: null,
    sets_collections: null,
  });

  const fetchFeaturedProduct = async () => {
    try {
      const res = await fetch("/products.json");
      const data = await res.json();

      const skincareProduct = data.skincare ? data.skincare[0] : null;
      const bodyHairProduct = data.hair_body ? data.hair_body[0] : null;
      const setsProduct = data.sets_collections ? data.sets_collections[0] : null;

      setFeaturedProducts({
        skincare: skincareProduct,
        hair_body: bodyHairProduct,
        sets_collections: setsProduct,
      });
    } catch (error) {
      console.error("Error fetching featured products:", error);
    }
  };

  useEffect(() => {
    fetchFeaturedProduct();
  }, []);

  return (
    <div className="home">
      {/* Image Slider */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="hero-slider"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <img src={img} alt={`Slide ${index + 1}`} className="slider-image" />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Categories Section */}
      <div className="category-section">
        <h2>Explore Our Categories</h2>
        <div className="category-list">
          <div
            className={`category-item ${menu === "skincare" ? "active" : ""}`}
            onClick={() => {
              setMenu("skincare");
              navigate("/skincare");
            }}
          >
            <img src={skincareCategory} alt="Skincare" className="category-image" />
            <p>Skincare {menu === "skincare" ? <span>✔</span> : null}</p>
          </div>

          <div
            className={`category-item ${menu === "hair_body" ? "active" : ""}`}
            onClick={() => {
              setMenu("hair_body");
              navigate("/hair_body");
            }}
          >
            <img src={bodyHairCategory} alt="Body & Hair" className="category-image" />
            <p>Body + Hair {menu === "hair_body" ? <span>✔</span> : null}</p>
          </div>

          <div
            className={`category-item ${menu === "sets_collections" ? "active" : ""}`}
            onClick={() => {
              setMenu("sets_collections");
              navigate("/sets_collections");
            }}
          >
            <img src={setsCategory} alt="Sets & Collections" className="category-image" />
            <p>Sets & Collections {menu === "sets_collections" ? <span>✔</span> : null}</p>
          </div>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="featured-products">
        <h2>Featured Products</h2>
        <div className="product-cards">
          {/* Skincare Featured Product */}
          {featuredProducts.skincare && (
            <Link
              to={`/products/skincare/${encodeURIComponent(featuredProducts.skincare.name)}`}
              className="product-card"
            >
              <img
                src={featuredProducts.skincare.image_url}
                alt={featuredProducts.skincare.name}
                className="product-image"
              />
              <div className="product-info">
                <h3>{featuredProducts.skincare.name}</h3>
                <p>${featuredProducts.skincare.price}</p>
                <button className="buy-btn">Buy Now</button>
              </div>
            </Link>
          )}

          {/* Body + Hair Featured Product */}
          {featuredProducts.hair_body && (
            <Link
              to={`/products/hair_body/${encodeURIComponent(featuredProducts.hair_body.name)}`}
              className="product-card"
            >
              <img
                src={featuredProducts.hair_body.image_url}
                alt={featuredProducts.hair_body.name}
                className="product-image"
              />
              <div className="product-info">
                <h3>{featuredProducts.hair_body.name}</h3>
                <p>${featuredProducts.hair_body.price}</p>
                <button className="buy-btn">Buy Now</button>
              </div>
            </Link>
          )}

          {/* Sets & Collections Featured Product */}
          {featuredProducts.sets_collections && (
            <Link
              to={`/products/sets_collections/${encodeURIComponent(
                featuredProducts.sets_collections.name
              )}`}
              className="product-card"
            >
              <img
                src={featuredProducts.sets_collections.image_url}
                alt={featuredProducts.sets_collections.name}
                className="product-image"
              />
              <div className="product-info">
                <h3>{featuredProducts.sets_collections.name}</h3>
                <p>${featuredProducts.sets_collections.price}</p>
                <button className="buy-btn">Buy Now</button>
              </div>
            </Link>
          )}
        </div>
      </div>

      {/* Customer Testimonials Section */}
      <div className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <img src={userImage} alt="John Doe" className="testimonial-img" />
            <p>"Amazing product! Highly recommend."</p>
            <h4>- John Doe</h4>
          </div>

          <div className="testimonial-card">
            <img src={userImage} alt="Jane Smith" className="testimonial-img" />
            <p>"Great experience. Will buy again!"</p>
            <h4>- Jane Smith</h4>
          </div>

          <div className="testimonial-card">
            <img src={userImage} alt="Mark Lee" className="testimonial-img" />
            <p>"Fantastic customer service."</p>
            <h4>- Mark Lee</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
