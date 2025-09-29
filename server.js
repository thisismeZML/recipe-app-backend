const express = require("express");
const mongoose = require("mongoose");
const recipeRoute = require("./routers/recipes-router");
const userRoute = require("./routers/user-routers");
const FeedbackRoute = require("./routers/feedbacks-route")
const morgan = require("morgan");
require("dotenv").config();
const cors = require("cors");
const AuthMiddleware = require("./middle/authMiddleware");
const cookieParser = require("cookie-parser");
const sentEmail = require("./helpers/sentEmail");

const app = express();
app.use(express.static("public"));
const mongoUrl =
  "mongodb+srv://zthedev:zthedev123@zthedev.kewtwuk.mongodb.net/?retryWrites=true&w=majority&appName=zthedev";

mongoose.connect(mongoUrl).then(() => {
  console.log("server is running");
  app.listen(process.env.PORT, () => {
    console.log(`app is running on port ${process.env.PORT}`);
  });
});

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

app.use(cookieParser());
app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.json());
app.use(morgan("dev"));
app.use("/api/recipes", AuthMiddleware, recipeRoute);
app.use("/api/user", userRoute);
app.use("/api", FeedbackRoute)

app.get("/sent-email", async (req, res) => {
  try {
    await sentEmail({
      view: "test",
      data: { name: "zml"},
      from: "zml@gmail.com",
      to: "zmk@gmail.com",
      subject: "testing email",
    });

    return res.send("email sent");
  } catch (e) {
    return res
      .status(500)
      .json({ error: e.message, status: 500, success: false });
  }
});
