const express = require("express");
const FeedbackController = require("../controlles/feedback-controller")

const router = express.Router();

router.post("/:id/feedback", FeedbackController.createFb);

router.get("/:id/feedback", FeedbackController.getFb);

router.patch("/:id/feedback", FeedbackController.updateFb);

router.delete("/:id/feedback", FeedbackController.deleteFb)

module.exports = router;