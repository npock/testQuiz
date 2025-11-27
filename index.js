const express = require("express");
const chalk = require("chalk");
const path = require("path");
const mongoose = require("mongoose");

const {
  addQuestion,
  getQuestions,
  removeQuestion,
  updateQuestion,
} = require("./questions.controller");
const Question = require("./models/Question");

const {
  addAnswer,
  getAnswers,
  updateAnswer,
  removeAnswer,
  addAnswers,
} = require("./answers.controller");

const port = 3000;
const app = express();

app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  })
);
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});

app.get("/api/questions", async (req, res) => {
  try {
    const questions = await getQuestions();

    console.log(questions);
    if (!questions) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.get("/api/questions/:id", async (req, res) => {
  try {
    const questionId = req.params.id;
    const question = await Question.findById(questionId);
    console.log(question);
    if (!question) {
      return res.status(404).json({ message: "Пользователь не найден" });
    }

    res.json(question);
  } catch (error) {
    res.status(500).json({ message: "Ошибка сервера" });
  }
});

app.put("/api/questions/:id", async (req, res) => {
  const newQuestion = await updateQuestion(req.body);
  res.json(newQuestion);
});

app.delete("/api/questions/:id", async (req, res) => {
  const questionId = req.params.id;
  try {
    await removeQuestion(req.params.id);
    res
      .status(200)
      .json({ success: true, message: `Question ${questionId} deleted` });
  } catch (error) {
    console.error("Ошибка при удалении:", error);
    res.status(500).json({ error: "Failed to delete the question" });
  }
});

app.get("/api/answers", async (req, res) => {
  const answers = await getAnswers();
  res.json(answers);
});

app.put("/api/answers/:id", async (req, res) => {
  const newAnswer = await updateAnswer(req.body);
  res.json(newAnswer);
});

app.delete("/api/answers/:id", async (req, res) => {
  const answerId = req.params.id;
  try {
    await removeAnswer(answerId);
    res
      .status(200)
      .json({ success: true, message: `Answer ${answerId} deleted` });
  } catch (error) {
    console.error("Ошибка при удалении:", error);
    res.status(500).json({ error: "Failed to delete the answer" });
  }
});

app.post("/api/questions", async (req, res) => {
  try {
    const createQuestion = await addQuestion(req.body);
    res.status(200).json(createQuestion);
  } catch (e) {
    console.error("Creation error", e);
    res.status(500).json({ error: "Failed to create the question" });
  }
});

app.post("/api/answers", async (req, res) => {
  try {
    const answers = await addAnswers(req.body);
    res.status(200).json(answers);
  } catch (e) {
    console.error("Creation error", e);
    res.status(500).json({ message: "Failed to create the Answer" });
  }
});

// app.post("/", async (req, res) => {
//   try {
//     await addNote(req.body.title);
//     res.render("index", {
//       title: "Express App",
//       notes: await getNotes(),
//       created: true,
//       error: false,
//     });
//   } catch (e) {
//     console.error("Creation error", e);
//     res.render("index", {
//       title: "Express App",
//       notes: await getNotes(),
//       created: false,
//       error: true,
//     });
//   }
// });

// app.delete("/:id", async (req, res) => {
//   await removeNote(req.params.id);
//   res.render("index", {
//     title: "Express App",
//     notes: await getNotes(),
//     created: false,
//     error: false,
//   });
// });

app.use(express.static(path.resolve(__dirname, "client/dist")));

mongoose
  .connect(
    "mongodb://ilia:mongoiliapass@localhost:27017/questionsdb?authSource=admin"
  )
  .then(async () => {
    // const idAnswer = await addAnswer({
    //   answer: "qwer tydsex",
    //   isTrue: true,
    //   forQuestion: "6914732040c3770c7f9e7860",
    // });
    // await addQuestionAndAnswers({
    //   question: "qw123",
    //   answers: [idAnswer],
    // });
    app.listen(port, () => {
      console.log(chalk.green(`Server has been started on port ${port}...`));
    });
  });
