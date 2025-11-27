const chalk = require("chalk");
const Answer = require("./models/Answer");

async function addAnswer(answer) {
  const createAnswer = await Answer.create(answer);

  console.log(createAnswer);
  console.log(chalk.bgGreen("Answer was added!"));
  return createAnswer.id;
}

async function addAnswers(answersArray) {
  const newAnswers = await Answer.insertMany(answersArray);

  console.log(chalk.bgGreen("Answers was added!"));
  return newAnswers;
}

async function getAnswers() {
  const answers = await Answer.find();

  return answers;
}

async function removeAnswer(id) {
  await Answer.deleteOne({ _id: id });
  console.log(chalk.red(`Question with id="${id}" has been removed.`));
}

async function updateAnswer(answerData) {
  console.log(answerData);
  const newAnswer = await Answer.findOneAndUpdate(
    { _id: answerData._id },
    { ...answerData }
  );
  console.log(
    chalk.bgGreen(`Question with id="${answerData.id}" has been updated!`)
  );
  return newAnswer;
}

async function removeManyAnswers(idsToDelete) {
  await Answer.deleteMany({
    _id: { $in: idsToDelete },
  });
}

module.exports = {
  addAnswer,
  getAnswers,
  removeAnswer,
  updateAnswer,
  removeManyAnswers,
  addAnswers,
};
