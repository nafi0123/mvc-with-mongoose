const express = require("express");
const cors = require("cors");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

// middlewares
app.use(errorHandler);
app.use(cors());
app.use(express.json());

// routes
app.use("/users", require("./routes/user.routes"));
app.use("/reviews",require("./routes/review.routes"))

// test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

module.exports = app;
