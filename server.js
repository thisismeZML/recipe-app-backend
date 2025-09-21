const express = require("express");
const mongoose = require("mongoose");
const recipeRoute = require("./routers/recipes-router");
const userRoute = require("./routers/user-routers");
const morgan = require("morgan");
require("dotenv").config();
const cors = require("cors");
const AuthMiddleware = require("./middle/authMiddleware");
const cookieParser = require("cookie-parser");

const app = express();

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
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/recipes", AuthMiddleware, recipeRoute);
app.use("/api/user", userRoute);
