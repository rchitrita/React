const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "chithu", // change to your MySQL password
  database: "mini_project",
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

// Register (always hash password)
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  // hash password before storing
  const hashedPassword = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?,?,?)",
    [name, email, hashedPassword],
    (err, result) => {
      if (err) return res.status(500).send({ message: "Database error", error: err });
      res.send({ message: "✅ User registered successfully!" });
    }
  );
});

// Login (check bcrypt or fallback for old plain-text passwords)
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).send({ message: "Database error", error: err });
    if (results.length === 0) return res.status(401).send({ message: "❌ User not found" });

    const user = results[0];

    let passwordIsValid = false;

    // Case 1: Password is hashed → compare with bcrypt
    if (user.password.startsWith("$2b$")) {
      passwordIsValid = bcrypt.compareSync(password, user.password);
    } else {
      // Case 2: Old plain password in DB → compare directly
      passwordIsValid = password === user.password;
    }

    if (!passwordIsValid) {
      return res.status(401).send({ message: "❌ Invalid password" });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user.id }, "secretkey", { expiresIn: "1h" });

    res.send({ message: "✅ Login successful", token, user });
  });
});

app.listen(3001, () => {
  console.log("🚀 Server running on port 3001");
});
