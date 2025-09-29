const express = require("express");
const RecipeController = require("../controlles/recipes-controller");
const { body } = require("express-validator");
const handleErrorMessage = require("../middle/handleErrorMessage");
const upload = require("../helpers/upload");

const router = express.Router();

router.get("", RecipeController.index);

router.post(
  "",
  [
    body("name").notEmpty(),
    body("description").notEmpty(),
    body("ingredients").notEmpty().isArray({ min: 2 }),
  ],
  handleErrorMessage,
  RecipeController.create
);

router.get("/:id", RecipeController.show);

router.patch("/:id", RecipeController.update);

router.delete("/:id", RecipeController.delete);

router.post(
  "/:id/upload",
  [
    upload.single("photo"),
    body("photo").custom((value, { req }) => {
      if (!req.file) {
        throw new Error("File is required");
      }

      if (!req.file.mimetype.startsWith("image")) {
        throw new Error("File must be an image");
      }
      return true;
    }),
  ],
  handleErrorMessage,
  RecipeController.upload
);

module.exports = router;
