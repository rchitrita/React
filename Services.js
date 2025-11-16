import React from "react";import "../App.css";             // Correct path for CSS

export const Services = () => {
  const servicesData = [
    { title: "Home Delivery", description: "Get your favorite meals delivered hot and fresh to your doorstep.", icon: "fas fa-truck" },
    { title: "Catering Services", description: "Perfect catering solutions for parties, weddings, and events.", icon: "fas fa-utensils" },
    { title: "Online Table Booking", description: "Reserve your table easily through our online booking system.", icon: "fas fa-chair" },
    { title: "Custom Meal Plans", description: "Personalized meal plans to fit your lifestyle and diet preferences.", icon: "fas fa-seedling" },
    { title: "Corporate Orders", description: "Special packages for corporate events and office lunches.", icon: "fas fa-briefcase" },
    { title: "Chef's Specials", description: "Exclusive dishes prepared by our top chefs every week.", icon: "fas fa-hat-chef" },
  ];

  const statsData = [
    { number: "10+", label: "Years of Excellence" },
    { number: "5000+", label: "Happy Customers" },
    { number: "100+", label: "Events Catered" },
    { number: "50+", label: "Delicious Dishes" },
  ];

  return (
    <div>
      
      {/* Hero Section */}
      <section className="services-hero food-hero">
        <div className="overlay"></div>
        <div className="services-hero-content">
          <h1>Our Services</h1>
          <p>Delicious food, amazing services – just for you!</p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <h2>Why Choose Us?</h2>
        <p>
          At <strong>Food Paradise</strong>, we believe that food is more than just a meal – it’s an experience.  
          With professional chefs, fresh ingredients, and unmatched service, we bring happiness to your table.
        </p>
      </section>

      {/* Services Cards */}
      <section className="services-section">
        <h2 className="section-title">What We Offer</h2>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div key={index} className="service-card">
              <div className="icon-wrapper">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        {statsData.map((stat, index) => (
          <div key={index} className="stat-card">
            <h3>{stat.number}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Services;
