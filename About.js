import React from "react";
  // ✅ Correct relative path (adjust if navbar is in src/)
import "../App.css";              // ✅ Import global styles

// Component for Info Card (Component Rendering)
const InfoCard = ({ title, description }) => (
  <div className="mv-card">
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

function About() {
  // Basic Element Rendering
  const pageTitle = "About Us";

  // Conditional Rendering
  const showWelcome = true;

  // Team List for List Rendering
  const teamMembers = [
    {
      name: "Radha",
      role: "Founder & CEO",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      name: "Amit",
      role: "Head Chef",
      img: "https://randomuser.me/api/portraits/men/46.jpg",
    },
    {
      name: "Priya",
      role: "Marketing Head",
      img: "https://randomuser.me/api/portraits/women/50.jpg",
    },
  ];

  return (
    <div>
    =

      {/* Hero Section */}
      <section className="about-hero">
        <div className="overlay"></div>
        <div className="about-hero-content">
          <h1>{pageTitle}</h1>
          <p>Learn more about our story, mission, and values.</p>

          {/* Conditional Rendering */}
          {showWelcome && (
            <p style={{ color: "yellow", fontWeight: "bold" }}>
              Welcome to Food Paradise About Page!
            </p>
          )}
        </div>
      </section>

      {/* About Content */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-text">
            <h2 style={{ color: "#e63946" }}>Who We Are</h2>
            <p>
              At <strong>Food Paradise</strong>, we believe in bringing you the
              best flavors from around the world. Our team is passionate about
              crafting delicious dishes with the freshest ingredients, ensuring
              every meal is a memorable experience.
            </p>
            <p>
              From Italian pastas to sizzling pizzas and fresh salads, we aim to
              satisfy every craving. Our commitment to quality and customer
              satisfaction sets us apart.
            </p>
          </div>
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="About Us"
            />
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-vision">
        <h2>Our Mission & Vision</h2>
        <div className="mv-container">
          <InfoCard
            title="Our Mission"
            description="To deliver delicious, high-quality meals that bring joy to every customer and create unforgettable dining experiences."
          />
          <InfoCard
            title="Our Vision"
            description="To be the most loved and trusted food destination, known for exceptional taste, service, and innovation."
          />
        </div>
      </section>

      {/* Our Team */}
      <section className="team-section">
        {teamMembers.length > 0 && <h2>Meet Our Team</h2>}

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <img src={member.img} alt={member.name} />
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <section className="contact-section">
        <h2>Contact Us</h2>
        <p>
          Have questions or feedback? We’d love to hear from you. Reach out to
          us anytime.
        </p>
        <div className="contact-info">
          <div className="contact-card">
            <i className="fas fa-map-marker-alt"></i>
            <p>123 Food Street, Delhi, India</p>
          </div>
          <div className="contact-card">
            <i className="fas fa-phone-alt"></i>
            <p>
              +91 98765 43210 <br />
              +91 91234 56789 <br />
              +91 99887 66554
            </p>
          </div>
          <div className="contact-card">
            <i className="fas fa-envelope"></i>
            <p>support@foodparadise.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
