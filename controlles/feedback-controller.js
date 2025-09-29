const Feedback = require("../models/feedbacks-model");
const mongoose = require("mongoose");

const FeedbackController = {
  createFb: async (req, res) => {
    try {
      const { id } = req.params;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ msg: "invalid id" });
      }

      const { text, rating } = req.body;

      const newFeedback = await Feedback.create({
        recipeId: id,
        text,
        rating,
      });

      return res.status(200).json({
        success: true,
        msg: "Feedback is given successfully",
        data: newFeedback,
      });
    } catch (e) {
      res.status(400).json({ error: e.message });
    }
  },
  getFb: async (req, res) => {
    const { id } = req.params;
    const feedback = await Feedback.find({ recipeId: id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({ success: true, data: feedback });
  },

  updateFb: async (req, res) => {
    try {
      const { id } = req.body;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ msg: "invalid id" });
      }

      const updateFeedback = await Feedback.findByIdAndUpdate(id, {
        ...req.body,
      });

      if (!updateFeedback) {
        return res.status(404).json({ msg: "Feedback not found" });
      }

      return res
        .status(200)
        .json({ success: true, msg: "Feedback Updated", data: updateFeedback });
    } catch (e) {
      return res.status(500).json({ msg: "Server Error" });
    }
  },

  deleteFb: async (req, res) => {
    try {
      const { id } = req.body;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ msg: "invalid id" });
      }

      const feedback = await Feedback.findByIdAndDelete(id);
      if (!feedback) {
        return res.status(404).json({ msg: "Feedback not found" });
      }

      return res
        .status(200)
        .json({ success: true, msg: "Feedback deleted", data: feedback });
    } catch (e) {
      return res.json({ msg: "Server Error" });
    }
  },
};

module.exports = FeedbackController;
