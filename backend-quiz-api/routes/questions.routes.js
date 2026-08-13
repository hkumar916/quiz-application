const express = require("express");
const QuestionsModel = require("../models/Questions.model");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
      const newQuestion = await QuestionsModel.create(req.body);

      res.status(201).json(newQuestion);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
);

router.get("/", async (req, res) => {
  try {
    const QuestionList = await QuestionsModel.find();
    res.status(200).send(QuestionList);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put(
  "/:id",  async (req, res) => {
    try {
      const { id } = req.params;
      const updatedQuestion = await QuestionsModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });

      if (!updatedQuestion) {
        return res.status(404).json({ message: "Question Not Found" });
      }

      res
        .status(200)
        .json({ message: "Question Updated Successfully", updatedQuestion });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
);

module.exports = router;
