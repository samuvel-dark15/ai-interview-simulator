require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const redis = require("./config/redis");

const interviewRoutes = require("./routes/interview-routes");

const app = express();

connectDB();

redis.set("test", "AI Interview Simulator");
redis.get("test").then(console.log);

app.use(cors());
app.use(express.json());

app.use("/api/interview", interviewRoutes);

app.get("/", (req, res) => {
  res.send("AI Interview Simulator API Running");
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});