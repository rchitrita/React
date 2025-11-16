// src/pages/Contact.js
import React, { useState } from "react";
import "../App.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [charCount, setCharCount] = useState(0);
  const maxChars = 300;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "message") setCharCount(value.length);

    setFormData({ ...formData, [name]: value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill out all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSuccess("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", message: "" });
    setCharCount(0);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>Contact Food Hub</h1>
          <p>We’d love to hear from you! Reach out with your feedback or queries.</p>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info">
        <h2>Get in Touch</h2>
        <div className="info-cards">
          <div className="info-card">
            <i className="fas fa-map-marker-alt"></i>
            <h3>Our Location</h3>
            <p>123 Food Street, Delhi, India</p>
          </div>
          <div className="info-card">
            <i className="fas fa-phone-alt"></i>
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>
          <div className="info-card">
            <i className="fas fa-envelope"></i>
            <h3>Email Us</h3>
            <p>support@foodhub.com</p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <h2>Send Us a Message</h2>
        <p className="form-subtitle">We’re here to answer your questions and hear your feedback.</p>
        <form className="contact-form" onSubmit={handleSubmit}>
          {error && <p className="error-msg">{error}</p>}
          {success && <p className="success-msg">{success}</p>}

          <input
            type="text"
            name="name"
            placeholder="Your Name *"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email *"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message *"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            maxLength={maxChars}
          ></textarea>
          <p className="char-count">{charCount}/{maxChars} characters</p>

          <button type="submit" className="btn-primary">
            Send Message
          </button>
        </form>
      </section>

      {/* Social Media Links */}
      <section className="social-links">
        <h3>Follow Us</h3>
        <div className="social-icons">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <h3>Subscribe to Our Newsletter</h3>
        <p>Get the latest updates and offers directly in your inbox.</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button className="btn-primary">Subscribe</button>
        </div>
      </section>
    </div>
  );
};

export default Contact;
