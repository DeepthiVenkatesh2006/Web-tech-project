// src/pages/Signup.jsx
import React, { useState } from "react";
import "../styles/signup.css";

export default function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "male",
    age: "",
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");

    if (!form.fullName || !form.email || !form.password) {
      setMsg("Please fill name, email and password.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setMsg("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          password: form.password,
          gender: form.gender,
          age: form.age || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");

      setMsg("Registered successfully!");
      setForm({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
        gender: "male",
        age: "",
      });
    } catch (err) {
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  }


      return (
    <div className="signup-page">
      <div className="signup-card">
        {/* page heading */}
        <h1 className="page-heading">Smart Sign Up</h1>

        <h2>Join MoveSmart</h2>
        <p className="muted">Start your smart transit journey today</p>
        ...

        <form className="signup-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
            />
          </label>

          <label>
            Confirm Password
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
          </label>

          <div className="row">
            <div className="col">
              <label>Gender</label>
              <div className="radio-row">
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={form.gender === "male"}
                    onChange={handleChange}
                  />{" "}
                  Male
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={form.gender === "female"}
                    onChange={handleChange}
                  />{" "}
                  Female
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="other"
                    checked={form.gender === "other"}
                    onChange={handleChange}
                  />{" "}
                  Other
                </label>
              </div>
            </div>

            <div className="col">
              <label>
                Age
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  min="10"
                  max="120"
                />
              </label>
            </div>
          </div>

          <button type="submit" className="primary" disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </button>

          <p className="status">{msg}</p>
        </form>
      </div>
    </div>
  );
}
