const express = require("express");
const UserController = require("../controlles/user-controller");
const { body } = require("express-validator");
const handleErrorMessage = require("../middle/handleErrorMessage");
const User = require("../models/user-model");
const AuthMiddleware = require("../middle/authMiddleware")

const router = express.Router();

router.get("", UserController.show);

router.post("/login", UserController.login);

router.post("/logout", UserController.logout);

router.post(
  "/register",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body('email').custom(async (email) => {
      const userExist = await User.findOne({ email });
      if (userExist) {
        throw new Error("Email is already in use");
      }
    }),
    body("password").isLength({ min: 6 }),
  ],
  handleErrorMessage,
  UserController.register
);

router.get("/me", AuthMiddleware ,UserController.me)

module.exports = router;
