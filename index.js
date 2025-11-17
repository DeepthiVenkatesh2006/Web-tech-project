const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/faqdb")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const faqSchema = new mongoose.Schema({
  question: String,
  answer: String,
});

const FAQ = mongoose.model("FAQ", faqSchema);

// Insert FAQs only once
app.get("/insert", async (req, res) => {
  const data = [
    {
      question: "Are ticket prices and travel duration shown on the dashboard?",
      answer:
        "Yes, for most routes we display estimated ticket prices and travel time to help you choose the best option.",
    },
    {
      question: "Does Move Smart cover all cities and transport services?",
      answer:
        "Currently, we support major cities and public transport in Karnataka only. Expanding soon!",
    },
    {
      question: "How do I find buses or metro between two locations?",
      answer:
        "Enter your start and destination. Dashboard shows all bus and metro options.",
    },
    {
      question: "Is Move Smart available as a mobile app?",
      answer:
        "We're working on a mobile version. Stay tuned!",
    },
    {
      question: "Is my feedback reviewed by the Move Smart team?",
      answer:
        "Yes, your feedback is reviewed to improve features and fix bugs.",
    },
    {
      question: "Can I use Move Smart without signing up?",
      answer:
        "No, you must create an account for routes, schedules, and dashboard.",
    },
  ];

  await FAQ.insertMany(data);
  res.send("Inserted!");
});

// Get all FAQs
app.get("/faqs", async (req, res) => {
  const faqs = await FAQ.find();
  res.json(faqs);
});

app.listen(5000, () => console.log("Backend running at http://localhost:5000"));

