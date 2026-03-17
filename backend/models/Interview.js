const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  role: String,
  companyLevel: String,
  question: String,
  code: String,
  feedback: String,
  score: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Interview", interviewSchema);