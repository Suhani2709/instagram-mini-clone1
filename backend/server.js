const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth"));
const postRoutes = require("./routes/post");
app.use("/post", postRoutes);

app.use("/user", require("./routes/user"));
app.use("/post", require("./routes/post"));

// 👇 ROOT ROUTE MUST BE HERE
app.get("/", (req, res) => {
  res.send("Instagram Mini Clone Backend is Running 🚀");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
