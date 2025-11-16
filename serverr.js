const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "chithu",
  database: "foodapp"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// API route to insert order
app.post("/order", (req, res) => {
  const { name, contact, dishes, total } = req.body;

  // Convert dishes array to CSV string if needed
  const dishCSV = Array.isArray(dishes) ? dishes.join(", ") : dishes;

  const sql = `
    INSERT INTO orders (name, contact, dish, total)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [name, contact, dishCSV, total], (err, result) => {
    if (err) {
      console.error("❌ Error inserting order:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json({ message: "✅ Dishes ordered successfully!" });
  });
});

// Get all orders
app.get("/orders", (req, res) => {
  db.query("SELECT * FROM orders ORDER BY created_at DESC", (err, results) => {
    if (err) {
      console.error("❌ Error fetching orders:", err);
      return res.status(500).json({ message: "Database error" });
    }
    res.json(results);
  });
});

// Start server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
