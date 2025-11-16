// src/pages/Feedback.js
import React, { useState } from "react";
import "../App.css"; // assuming you want to reuse App.css

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: "",
    favoriteDish: "",
    comments: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!formData.name || !formData.email || !formData.rating) {
      alert("Please fill in all required fields (Name, Email, Rating).");
      return;
    }

    // Here you can send data to backend API
    console.log("Feedback submitted:", formData);

    setSuccess("Thank you for your feedback!");
    setFormData({
      name: "",
      email: "",
      rating: "",
      favoriteDish: "",
      comments: "",
    });
  };

  return (
    <div className="feedback-container">
      <h2>Food Hub Feedback</h2>
      <p>We value your feedback! Please let us know how we're doing.</p>
      {success && <p className="success-msg">{success}</p>}
      <form className="feedback-form" onSubmit={handleSubmit}>
        <label>
          Name<span style={{color: "red"}}>*</span>:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
          />
        </label>

        <label>
          Email<span style={{color: "red"}}>*</span>:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
          />
        </label>

        <label>
          Rating (1-5)<span style={{color: "red"}}>*</span>:
          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
          >
            <option value="">Select Rating</option>
            <option value="1">1 - Poor</option>
            <option value="2">2 - Fair</option>
            <option value="3">3 - Good</option>
            <option value="4">4 - Very Good</option>
            <option value="5">5 - Excellent</option>
          </select>
        </label>

        <label>
          Favorite Dish:
          <input
            type="text"
            name="favoriteDish"
            value={formData.favoriteDish}
            onChange={handleChange}
            placeholder="Your Favorite Dish"
          />
        </label>

        <label>
          Comments:
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            placeholder="Your Comments"
          />
        </label>

        <button type="submit" className="submit-btn">
          Submit Feedback
        </button>
      </form>
    </div>
  );
};

export default Feedback;
