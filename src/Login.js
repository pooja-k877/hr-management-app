import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee"); // default role

  const handleLogin = () => {
    if (email && password) {
      onLogin({ email, role }); // pass role to App.js
    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px", color: "white" }}>
      <h1>HR Management System</h1>
      
      <input 
        type="email" 
        placeholder="Email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: "10px", margin: "10px", borderRadius: "5px" }}
      />
      <br />

      <input 
        type="password" 
        placeholder="Password" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: "10px", margin: "10px", borderRadius: "5px" }}
      />
      <br />

      {/* Role Dropdown: Employee or HR/Admin */}
      <select 
        value={role} 
        onChange={(e) => setRole(e.target.value)}
        style={{ padding: "10px", margin: "10px", borderRadius: "5px" }}
      >
        <option value="employee">Employee</option>
        <option value="hr">HR/Admin</option>
      </select>
      <br />

      <button
  onClick={handleLogin}
  style={{
    padding: "12px 30px",        // makes button broad
    borderRadius: "8px",
    backgroundColor: "white",    // black background
    color: "black",              // white text
    fontWeight: "bold",          // bold text
    fontSize: "16px",            // slightly bigger text
    border: "none",
    cursor: "pointer",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.3)", // shadow for 3D effect
    transition: "0.3s ease",     // smooth hover effect
  }}
  onMouseOver={(e) => (e.target.style.backgroundColor = "#e8dfdfff")} // hover darker
  onMouseOut={(e) => (e.target.style.backgroundColor = "white")} // back to black
>
  Login
</button>

    </div>
  );
}