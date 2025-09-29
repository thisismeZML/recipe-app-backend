const jwt = require("jsonwebtoken");
const User = require("../models/user-model");

const AuthMiddleware = (req, res, next) => {
  const token = req.cookies?.jwt;

  if (!token) {
    return res.status(400).json({ msg: "Token needs to be provided" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decodedToken) => {
    if (err) {
      return res.status(401).json({ msg: "Unauthorized" });
    }

    User.findById(decodedToken._id).then((user) => {
      req.user = user;
      next();
    });
  });
};

module.exports = AuthMiddleware;
