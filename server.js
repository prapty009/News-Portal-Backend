const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Atlas connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(" MongoDB Atlas Connected"))
  .catch(err => console.error(" Connection Error:", err));

// Routes
const newsRoutes = require("./routes/news");
const commentRoutes = require("./routes/comments");

app.use("/api/news", newsRoutes);
app.use("/api/news", commentRoutes);

app.listen(process.env.PORT, () => {
  console.log(` Server running on port ${process.env.PORT}`);
});
