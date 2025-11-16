import React, { useState } from "react";
import "../App.css";


const foodItems = [
  { name: "Italian Pasta", category: "Main Course", image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092" },
  { name: "Cheesy Pizza", category: "Main Course", image: "pizza.png" },

  { name: "French Fries", category: "Snacks", image:"ii.jpeg" },
  { name: "Chocolate Cake", category: "Dessert", image: "ccc.jpeg" },
  { name: "Ice Cream Sundae", category: "Dessert", image: "ii.jpeg" },
];

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="gallery-page">
      <h2 className="gallery-title">🍴 Our Food Gallery</h2>

      <div className="gallery-grid">
        {foodItems.map((item, index) => (
          <div key={index} className="gallery-card" onClick={() => setSelectedImg(item.image)}>
            <img src={item.image} alt={item.name} className="gallery-img" />
            <div className="overlay">
              <p>{item.name}</p>
              <small>{item.category}</small>
            </div>
          </div>
        ))}
      </div>

      {selectedImg && (
        <div className="lightbox" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg} alt="Enlarged Food" />
          <span className="close-btn" onClick={() => setSelectedImg(null)}>×</span>
        </div>
      )}
    </div>
  );
};

export default Gallery;
