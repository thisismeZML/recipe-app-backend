const jwt = require("jsonwebtoken");

const AuthMiddleware = (req, res, next) => {
  const token = req.cookies?.jwt;

  if (!token) {
    return res.status(400).json({ msg: "Token needs to be provided" });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, decodedToken) => {
    if (err) {
      return res.status(401).json({ msg: "Unauthorized" });
    }
    req.user = decodedToken;
    next();
  });
};

module.exports = AuthMiddleware;
