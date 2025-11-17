// src/components/FAQList.jsx
import React, { useEffect, useState } from "react";
import FAQItem from "./FAQItem";

export default function FAQList() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const res = await fetch("http://localhost:5000/faqs"); // backend route
        if (!res.ok) throw new Error("Failed to fetch FAQs");
        const data = await res.json();
        setFaqs(data);
      } catch (e) {
        console.error("FAQ fetch error:", e);
        setErr(e.message || "Error loading FAQs");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p style={{padding:20}}>Loading FAQs…</p>;
  if (err) return <p style={{color:'red', padding:20}}>Error: {err}</p>;
  if (!Array.isArray(faqs) || faqs.length === 0) return <p style={{padding:20}}>No FAQs yet.</p>;

  return (
    <div>
      {faqs.map((faq) => (
        <FAQItem key={faq._id || faq.id} faq={faq} />
      ))}
    </div>
  );
}
