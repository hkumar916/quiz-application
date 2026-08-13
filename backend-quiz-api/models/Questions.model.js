const mongoose = require("mongoose");

const questionsShema = mongoose.Schema({
  question: {
    type: String,
    required: [true, "question is required"],
    minlength: [5, "question must be at least 5 characters long"],
    maxlength: [100, "question cannot exceed 100 characters"],
  },
  correct_answer: {
    type: String,
    required: [true, "question is required"],
    minlength: [2, "question must be at least 5 characters long"],
    maxlength: [100, "question cannot exceed 100 characters"],
  },
  incorrect_answers: [{
    type: String,
    required: [true, "incorrect question(s) are required"],
  }],
});

questionsShema.virtual("id").get(function () {
  return this._id.toHexString();
});

questionsShema.set("toJSON", {
  virtuals: true,
});

module.exports = mongoose.model("Questions", questionsShema);
