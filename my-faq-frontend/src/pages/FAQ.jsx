import React, { useEffect, useState } from "react";
import "./FAQ.css";

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/faqs")
      .then(res => res.json())
      .then(data => setFaqs(data))
      .catch(() => console.log("Failed to fetch FAQs"));
  }, []);

  return (
    <div className="faq-page">
      <div className="faq-header">
        <div className="faq-header-icon">❓</div>
        <h1 className="faq-title">How Can We Help?</h1>
        <p className="faq-subtitle">
          Get quick answers to the most frequently asked questions about MoveSmart
        </p>
      </div>

      <div className="faq-container">
        {faqs.map((faq, index) => (
          <div
            key={faq.id}
            className={`faq-item ${openIndex === index ? "open" : ""}`}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <div className="faq-question">
              <div style={{ display: "flex", alignItems: "center" }}>
                <div className="faq-icon">💬</div>
                {faq.question}
              </div>
              <span>{openIndex === index ? "▲" : "▼"}</span>
            </div>

            <div className="faq-answer">{faq.answer}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
