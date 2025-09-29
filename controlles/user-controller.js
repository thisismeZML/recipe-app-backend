const User = require("../models/user-model");
const createToken = require("../helpers/createToken");

const UserController = {
  login: async (req, res) => {
    try {
      const { email, password } = req.body;
      const UserInfo = await User.login(email, password);

      const token = createToken(UserInfo._id);
      res.cookie("jwt", token, {
        httpOnly: true,
        maxAge: 3 * 24 * 60 * 60 * 1000,
      });

      return res.status(200).json({
        success: true,
        msg: "User logged in successfully",
        data: UserInfo,
        token,
      });
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  },
  register: async (req, res) => {
    const { name, email, password } = req.body;
    try {
      const UserInfo = await User.register(name, email, password);
      const token = createToken(UserInfo._id);
      res.cookie("jwt", token, {
        httpOnly: true,
        maxAge: 3 * 24 * 60 * 60 * 1000,
      });

      return res.status(200).json({
        success: true,
        msg: "User created successfully",
        data: UserInfo,
        token,
      });
    } catch (e) {
      return res.status(400).json({ error: e.message });
    }
  },
  show: async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      msg: "User created successfully",
      data: users,
    });
  },
  logout: (req, res) => {
    res.cookie("jwt", "", { maxAge: 1 });
    return res
      .status(200)
      .json({ success: true, msg: "User logged out successfully" });
  },
  me: (req, res) => {
    return res.json(req.user)
  },
};

module.exports = UserController;
