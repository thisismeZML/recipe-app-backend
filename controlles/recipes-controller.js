const Recipe = require("../models/recipes-model");
const mongoose = require("mongoose");
const removeFile = require("../helpers/removeFile");
const User = require("../models/user-model");
const emailQueue = require("../queues/emailQueue");

const RecipeController = {
  index: async (req, res) => {
    const limit = 6;
    const page = req.query.page || 1;
    const recipe = await Recipe.find()
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const totalRecipeCount = await Recipe.countDocuments();
    const totalPage = Math.ceil(totalRecipeCount / limit);

    const links = {
      isNext: page == totalPage ? false : true,
      isPrev: page == 1 ? false : true,
      currentPage: page,
      loopablelink: [],
    };

    for (let index = 0; index < totalPage; index++) {
      const number = index + 1;
      links.loopablelink.push({ number });
    }

    const response = {
      data: recipe,
      links,
    };

    return res.json(response);
  },
  create: async (req, res) => {
    try {
      const { name, description, ingredients } = req.body;
      const recipe = await Recipe.create({
        name,
        description,
        ingredients,
      });

      // Email sent
      const users = await User.find(null, ["email"]);
      let emails = users.map((user) => user.email);
      emails = emails.filter((email) => email !== req.user.email);

      emailQueue.add({
        view: "email",
        data: { name: req.user.name, recipe },
        from: req.user.email,
        to: emails,
        subject: "Recipe is created by someone",
      });

      return res.json({
        success: true,
        msg: "Recipe created successfully",
        data: recipe,
      });
    } catch (err) {
      return res.status(400).json({ msg: err.message });
    }
  },
  show: async (req, res) => {
    const { id } = req.params;
    console.log(id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "invalid id" });
    }

    const recipe = await Recipe.findById(id);
    if (!recipe) {
      return res.status(404).json({ msg: "recipe not found" });
    }

    return res.json(recipe);
  },
  update: async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "invalid id" });
    }

    const recipe = await Recipe.findByIdAndUpdate(id, {
      ...req.body,
    });
    if (!recipe) {
      return res.status(404).json({ msg: "recipe not found" });
    }

    return res.json({
      success: true,
      msg: "Recipe created successfully",
      data: recipe,
    });
  },
  delete: async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ msg: "invalid id" });
    }

    const recipe = await Recipe.findByIdAndDelete(id);

    await removeFile(`${__dirname}/../public/${recipe.photo}`);

    if (!recipe) {
      return res.status(404).json({ msg: "recipe not found" });
    }

    return res.json({
      success: true,
      msg: "Recipe deleted successfully",
      data: recipe,
    });
  },
  upload: async (req, res) => {
    try {
      const { id } = req.params;
      console.log(id);
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ msg: "invalid id" });
      }
      let recipe = await Recipe.findByIdAndUpdate(id, {
        photo: "/" + req.file.filename,
      });

      await removeFile(`${__dirname}/../public/${recipe.photo}`);

      return res.status(200).json({
        success: true,
        msg: "Image uploaded successfully",
        data: recipe,
      });
    } catch (e) {
      return res.status(400).json({ msg: e.message });
    }
  }
};

module.exports = RecipeController;
