// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Signup from "./pages/Signup";
import FAQ from "./pages/FAQ";
import Login from "./pages/Login";
import About from "./pages/About";
import Home from "./pages/Home";
import "./styles/faq.css";

export default function App() {
  return (
    <BrowserRouter>
      <header style={{ padding: 12, display: "flex", justifyContent: "flex-end", gap: 20 }}>
        <Link to="/faq">FAQ</Link>
        <Link to="/about">About Us</Link>
        <Link to="/login">Login</Link>
      </header>

      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
