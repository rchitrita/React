import React, { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";

const Menu = () => {
  const initialDishes = [
    { name: "Fresh Salad", price: 150, category: "Starter", image: "ff.jpeg" },
    { name: "Tomato Soup", price: 120, category: "Starter", image: "aa.jpeg" },
    { name: "Bruschetta", price: 180, category: "Starter", image: "bb.jpeg" },
    { name: "Italian Pasta", price: 250, category: "Main Course", image: "pp.jpg" },
    { name: "Cheesy Pizza", price: 300, category: "Main Course", image: "pizza.png" },
    { name: "Paneer Butter Masala", price: 280, category: "Main Course", image: "cc.jpeg" },
    { name: "Grilled Chicken", price: 350, category: "Main Course", image: "gg.jpeg" },
    { name: "Grilled Sandwich", price: 120, category: "Snacks", image: "ww.jpeg" },
    { name: "French Fries", price: 100, category: "Snacks", image: "fr.jpeg" },
    { name: "Spring Rolls", price: 140, category: "Snacks", image: "ss.jpeg" },
    { name: "Chocolate Cake", price: 200, category: "Dessert", image: "ccc.jpeg" },
    { name: "Ice Cream Sundae", price: 180, category: "Dessert", image: "ii.jpeg" },
    { name: "Gulab Jamun", price: 120, category: "Dessert", image: "qq.jpeg" },
  ];

  const [order, setOrder] = useState({
    name: "",
    contact: "",
    dishes: initialDishes.map(d => ({ ...d, quantity: 0 })),
  });

  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const total = order.dishes.reduce((sum, d) => sum + d.price * d.quantity, 0);
    setTotalPrice(total);
  }, [order.dishes]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrder({ ...order, [name]: value });
  };

  const handleDishQuantityChange = (index, value) => {
    const updatedDishes = [...order.dishes];
    updatedDishes[index].quantity = parseInt(value);
    setOrder({ ...order, dishes: updatedDishes });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (order.contact.length !== 10) {
      alert("❌ Contact number must be exactly 10 digits");
      return;
    }
    const selectedDishes = order.dishes.filter(d => d.quantity > 0);
    if (selectedDishes.length === 0) {
      alert("❌ Please select at least one dish");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/order", {
        name: order.name,
        contact: order.contact,
        dishes: selectedDishes.map(d => d.name).join(", "),
        quantities: selectedDishes.map(d => d.quantity).join(", "),
        prices: selectedDishes.map(d => d.price).join(", "),
        total: totalPrice,
      });
      alert(res.data.message);
      setOrder({ name: "", contact: "", dishes: initialDishes.map(d => ({ ...d, quantity: 0 })) });
    } catch (err) {
      alert("❌ Failed to place order. Try again.");
    }
  };

  return (
    <div className="menu-page">
      <h2 className="menu-title">🍴 Our Delicious Menu</h2>

      {["Starter", "Main Course", "Snacks", "Dessert"].map(category => (
        <div key={category}>
          <h3 className="category-title">{category}</h3>
          <div className="menu-list">
            {order.dishes.filter(d => d.category === category).map((dish, index) => (
              <div key={index} className="menu-card">
                <div className="dish-header">
                  <img src={dish.image} alt={dish.name} className="dish-img" />
                  <div className="dish-info">
                    <h4>{dish.name}</h4>
                    <span>₹{dish.price}</span>
                  </div>
                </div>
                <label>
                  Quantity:
                  <select
                    value={dish.quantity}
                    onChange={e => handleDishQuantityChange(order.dishes.indexOf(dish), e.target.value)}
                  >
                    {Array.from({ length: 11 }, (_, i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </label>
                {dish.quantity > 0 && <p>Subtotal: ₹{dish.quantity * dish.price}</p>}
              </div>
            ))}
          </div>
        </div>
      ))}

      <h2 className="menu-title">🛒 Place Your Order</h2>
      <form className="menu-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={order.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact Number (10 digits)"
          value={order.contact}
          onChange={handleChange}
          required
        />

        <h3>Selected Items:</h3>
        <table border="1" style={{ marginBottom: "10px", width: "100%", textAlign: "left" }}>
          <thead>
            <tr>
              <th>Dish</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {order.dishes.filter(d => d.quantity > 0).map((d, idx) => (
              <tr key={idx}>
                <td>{d.name}</td>
                <td>{d.quantity}</td>
                <td>₹{d.price}</td>
                <td>₹{d.price * d.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="total-price"><strong>Grand Total: ₹{totalPrice}</strong></p>

        <button type="submit" className="btn-primary">Submit Order</button>
      </form>
    </div>
  );
};

export default Menu;
