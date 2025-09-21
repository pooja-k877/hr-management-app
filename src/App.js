import React, { useState } from "react";
import './App.css';
import Login from './Login';
import Employee from './Employee';
import Admin from './Admin';

export default function App() {
  const [user, setUser] = useState(null);

  if (!user) return <Login onLogin={setUser} />;

  // Role-based routing
  if (user.role === "hr") return <Admin />;  // HR/Admin portal
  return <Employee />;                       // Employee portal
}
