import React, { useState } from "react";


export const Homee = () => {
  // Featured Dishes State
  const [dishes, setDishes] = useState([
    { name: "Italian Pasta", img: "pp.jpg" },
    { name: "Cheesy Pizza", img: "pizza.png" },
    { name: "Fresh Salad", img: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759" },
  ]);

  // Extra dishes for Load More feature
  const extraDishes = [
    { name: "Grilled Sandwich", img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
    { name: "Chocolate Cake", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
  ];

  const [showMore, setShowMore] = useState(false);

  const handleLoadMore = () => {
    setDishes([...dishes, ...extraDishes]);
    setShowMore(true);
  };

  return (
    <div>
      

      {/* Hero Section */}
      <section className="hero-section">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Food Paradise</h1>
          <p className="hero-subtitle">Delicious Meals Delivered Fresh</p>
          <div className="hero-buttons">
            <a href="/menu" className="btn-primary">Explore Menu</a>
            <a href="/contact" className="btn-secondary">Contact Us</a>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="section-light">
        <h2 className="section-title">Our Featured Dishes</h2>
        <div className="grid-container">
          {dishes.map((dish, index) => (
            <div key={index} className="card">
              <img src={dish.img} alt={dish.name} className="card-img" />
              <h3 className="card-title">{dish.name}</h3>
              <p className="card-text">Delicious and freshly made!</p>
            </div>
          ))}
        </div>
        {!showMore && (
          <button onClick={handleLoadMore} className="btn-load-more">
            Load More
          </button>
        )}
      </section>

      {/* Why Choose Us */}
      <section className="section-gray">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="grid-container">
          <div className="info-card">
            <h3>Fresh Ingredients</h3>
            <p>We use the finest and freshest ingredients for every dish.</p>
          </div>
          <div className="info-card">
            <h3>Best Chefs</h3>
            <p>Our experienced chefs bring out the best flavors.</p>
          </div>
          <div className="info-card">
            <h3>Fast Delivery</h3>
            <p>Get your favorite meals delivered hot and fresh.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-light">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="grid-container">
          {[
            { name: "Radha", review: "Absolutely loved the food and ambiance. Highly recommend!" },
            { name: "Amit", review: "Great service and mouth-watering dishes. Will visit again!" },
            { name: "Priya", review: "The best dining experience ever. A must-visit place!" },
          ].map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <p className="testimonial-text">"{testimonial.review}"</p>
              <h4 className="testimonial-author">{testimonial.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2>Ready to Taste the Best?</h2>
        <p>Order now and enjoy an unforgettable meal!</p>
        <a href="/menu" className="btn-white">Order Now</a>
      </section>
    </div>
  );
};

export default Homee;
