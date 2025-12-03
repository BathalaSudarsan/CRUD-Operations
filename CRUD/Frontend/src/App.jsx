import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", role: "" });

  // Base URL for backend
  const API = "http://localhost:5000/api/users";

  // Fetch all users
  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add new user
  const addUser = async () => {
    if (!form.name || !form.role) return alert("Enter all fields");
    await axios.post(API, form);
    setForm({ name: "", role: "" });
    fetchUsers();
  };

  // Delete user
  const deleteUser = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchUsers();
  };

  // Update user
  const updateUser = async (id) => {
    const newRole = prompt("Enter new role:");
    if (newRole) {
      await axios.put(`${API}/${id}`, { role: newRole });
      fetchUsers();
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", textAlign: "center" }}>
      <h2>👩‍💻 React + Node CRUD Demo</h2>

      <div style={{ marginBottom: "16px", justifyContent:'center'}}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          style={{ margin: "5px", padding: "6px" }}
        />
        <input
          type="text"
          placeholder="Role"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          style={{ margin: "5px", padding: "6px" }}
        />
        <button onClick={addUser}>Add</button>
      </div>

      <ul style={{ listStyle: "none", padding: "5px" }}>
        {users.map((user) => (
          <li
            key={user.id}
            style={{
              background: "#f9f9f9",
              padding: "8px",
              margin: "5px 0",
              borderRadius: "6px",
            }}
          >
            <b>{user.name}</b> - {user.role}
            <div style={{ margin: "6px" }}>
              <button onClick={() => updateUser(user.id)}>Edit</button>
              <button onClick={() => deleteUser(user.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
