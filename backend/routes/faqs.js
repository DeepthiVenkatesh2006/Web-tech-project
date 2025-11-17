// backend/routes/faqs.js
const express = require('express');
const router = express.Router();

// In-memory sample FAQs (6 items)
let faqs = [
  {
    id: 1,
    question: "Are ticket prices and travel duration shown on the dashboard?",
    answer: "Yes, for most routes we display estimated ticket prices and travel time to help you choose the best option."
  },
  {
    id: 2,
    question: "Does Move Smart cover all cities and transport services?",
    answer: "Currently, we support major cities and their public transport systems in Karnataka only. We're continuously expanding coverage."
  },
  {
    id: 3,
    question: "How do I find available buses or metro between two locations?",
    answer: "Enter your starting point and destination in the search bar. The dashboard will show available public transport options including buses and metro."
  },
  {
    id: 4,
    question: "Is Move Smart available as a mobile app?",
    answer: "We're working on a mobile version to make travel planning even easier. Stay tuned for updates on app availability."
  },
  {
    id: 5,
    question: "Is my feedback reviewed by the Move Smart team?",
    answer: "Yes, all feedback is carefully reviewed by our team to improve features, fix bugs, and enhance user experience."
  },
  {
    id: 6,
    question: "Can I use Move Smart without signing up?",
    answer: "No, you need to create an account to access route searches, schedules, and other dashboard features. Signing up ensures a personalized and secure experience."
  }
];

// GET /faqs  -> return all FAQs
router.get('/faqs', (req, res) => {
  res.json(faqs);
});

// (optional) POST /faqs to add more items (for testing)
router.post('/faqs', (req, res) => {
  const { question, answer } = req.body;
  if (!question || !answer) return res.status(400).json({ message: 'question & answer required' });
  const newItem = { id: faqs.length ? faqs[faqs.length - 1].id + 1 : 1, question, answer };
  faqs.push(newItem);
  res.status(201).json(newItem);
});

module.exports = router;
