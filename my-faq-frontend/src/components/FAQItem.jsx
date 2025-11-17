// src/components/FAQItem.jsx
import React, { useState } from "react";

export default function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="faq-item" style={{ marginBottom: 14 }}>
      <button
        type="button"
        className="faq-question"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={`answer-${faq._id || faq.id}`}
      >
        <div className="faq-left">
          <div className="faq-icon">💬</div>
          <span className="faq-title">{faq.question}</span>
        </div>

        <div className="arrow">{open ? "▲" : "▼"}</div>
      </button>

      <div
        id={`answer-${faq._id || faq.id}`}
        className={`faq-answer ${open ? "open" : ""}`}
        role="region"
        aria-hidden={!open}
        style={{ marginTop: 8 }}
      >
        {faq.answer}
      </div>
    </div>
  );
}
