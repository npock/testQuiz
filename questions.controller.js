const chalk = require("chalk");
const Question = require("./models/Question");
const { getAnswers, removeManyAnswers } = require("./answers.controller");

async function addQuestion(question) {
  const createQuestion = await Question.create(question);
  console.log(createQuestion);
  console.log(chalk.bgGreen("Question was added!"));
  return createQuestion;
}

async function getQuestions() {
  const questions = await Question.find();

  return questions;
}

async function removeQuestion(id) {
  await Question.deleteOne({ _id: id });
  const answers = await getAnswers();
  const answersIdsToDelete = answers.filter((answer) => {
    if (answer.forQuestion === id) {
      return answer.forQuestion;
    }
  });

  await removeManyAnswers(answersIdsToDelete);

  console.log(chalk.red(`Question with id="${id}" has been removed.`));
}

async function updateQuestion(questionData) {
  console.log(questionData);
  const newQuestion = await Question.findOneAndUpdate(
    { _id: questionData._id },
    { ...questionData }
  );
  console.log(
    chalk.bgGreen(`Question with id="${questionData.id}" has been updated!`)
  );
  return newQuestion;
}

module.exports = {
  addQuestion,
  getQuestions,
  removeQuestion,
  updateQuestion,
};
