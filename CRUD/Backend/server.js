// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Sample in-memory data
let users = [
  { id: 1, name: "Sudarsan", role: "Developer" },
  { id: 2, name: "Rahul", role: "Tester" },
  {id: 3, name:"Rajesh", role: "Testing"}
];

// ==================== ROUTES ====================

// 1️⃣ GET all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// 2️⃣ GET user by ID
app.get("/api/users/:id", (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// 3️⃣ POST - Add new user
app.post("/api/users", (req, res) => {
  const { name, role } = req.body;
  const newUser = { id: Date.now(), name, role };
  users.push(newUser);
  
  res.status(201).json(newUser);
});

// 4️⃣ PUT - Update user
app.put("/api/users/:id", (req, res) => {
  const { name, role } = req.body;
  const user = users.find((u) => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  user.name = name || user.name;
  user.role = role || user.role;
  res.json(user);
});

// 5️⃣ DELETE - Remove user
app.delete("/api/users/:id", (req, res) => {
  users = users.filter((u) => u.id !== parseInt(req.params.id));
  res.json({ message: "User deleted successfully" });
});

// 6️⃣ Example root endpoint
app.get("/", (req, res) => {
  res.send("Node.js backend is running 🚀");
});

// =================================================
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
