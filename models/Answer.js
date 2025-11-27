const mongoose = require("mongoose");

const AnswerSchema = mongoose.Schema({
  answer: {
    type: String,
    required: true,
  },
  isTrue: {
    type: Boolean,
    required: true,
  },
  forQuestion: {
    type: String,
    required: true,
  },
});

const Answer = mongoose.model("Answer", AnswerSchema);

module.exports = Answer;
