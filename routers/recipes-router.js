const express = require("express");
const RecipeController = require("../controlles/recipes-controller");
const { body } = require("express-validator");
const handleErrorMessage = require("../middle/handleErrorMessage");

const router = express.Router();

router.get("", RecipeController.index);

router.post(
  "",
  [
    body("name").notEmpty(),
    body("description").notEmpty(),
    body("ingredients").notEmpty().isArray({ min: 2 }),
  ],
  handleErrorMessage
  ,
  RecipeController.create
);

router.get("/:id", RecipeController.show);

router.patch("/:id", RecipeController.update);

router.delete("/:id", RecipeController.delete);

module.exports = router;
