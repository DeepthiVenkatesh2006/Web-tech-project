import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Login failed");

      // Save user data if needed
      localStorage.setItem("movesmart_user", JSON.stringify(data.user));

      // ⬅️ Redirect to blank home page
      navigate("/home");

    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <div className="login-page">
      <header className="top-nav">
        <div className="logo">🗺️ Plan ,Travel, Move Smarter Across Karnataka☺️ </div>
        <nav>
          {/* <Link to="/faq" className="nav-link">FAQ</Link>
          <Link to="/about" className="nav-link">About Us</Link> */}
        </nav>
      </header>

      <div className="login-card">
        <h1 className="brand">MoveSmart</h1>
        <p className="sub">Karnataka Transit</p>

        <form className="login-form" onSubmit={onSubmit}>
          <label>Email
            <input name="email" value={form.email} onChange={onChange} placeholder="your.email@example.com" />
          </label>

          <label>Password
            <input name="password" type="password" value={form.password} onChange={onChange} placeholder="Password" />
          </label>

          <button type="submit" className="signin-btn">GET IN</button>

          <div className="signup-link">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </div>

          {msg && <div className="error">{msg}</div>}
        </form>

        <div className="icons-row">
          <div className="transport-icon">🚌 Bus</div>
          <div className="transport-icon">🚇 Metro</div>
        </div>
      </div>
    </div>
  );
}
