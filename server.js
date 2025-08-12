const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/auth");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/studentPortal", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB error:", err));

app.use("/api/auth", authRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
// frontend/index.js
// Smooth scroll to sections on navigation link click
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').replace('#', '');
    const section = document.getElementById(targetId);
    if (section) {
      e.preventDefault();
      // Remove active from all
      document.querySelectorAll('.section-slide').forEach(sec => sec.classList.remove('active'));
      // Add active to target
      section.classList.add('active');
      // Scroll to section
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// On page load, show the first section
window.addEventListener('DOMContentLoaded', () => {
  const first = document.querySelector('.section-slide');
  if (first) first.classList.add('active');
});
