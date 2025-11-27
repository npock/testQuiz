import { useState } from "react";
import { useQuestions } from "../../providers/QuestionsProvider";
import { useAnswers } from "../../providers/AnswerProvider";

export const CreateQuestion = () => {
  const [newQuestion, setNewQuestion] = useState({ question: "" });
  const [answers, setAnswers] = useState([]);

  const { createQuestion } = useQuestions();
  const { createAnswers } = useAnswers();

  const options = [
    {
      value: true,
      label: "true",
    },
    {
      value: false,
      label: "false",
    },
  ];

  const addAnswer = () => {
    const newAnswer = {
      id: Date.now(),
      answer: "",
      isTrue: false,
      forQuestion: "",
    };

    setAnswers((prevAnswers) => [...prevAnswers, newAnswer]);
  };

  const deleteAnswer = (id) => {
    setAnswers((prevAnswers) => prevAnswers.filter((a) => a.id !== id));
  };

  const handleChangeQuestion = (e) => {
    const { name, value } = e.target;
    setNewQuestion({ [name]: value });
  };

  const handleChangeAnswer = (id, e) => {
    const { name, value } = e.target;

    // const answer = { [name]: value };
    setAnswers((prevAnswers) =>
      prevAnswers.map((answer) =>
        answer.id === id ? { ...answer, [name]: value } : answer
      )
    );
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const addedQuestion = await createQuestion(newQuestion);
    const forQuestionId = addedQuestion._id;
    console.log(forQuestionId);

    const finishAnswers = answers.map((answer) => {
      return { ...answer, forQuestion: forQuestionId };
    });

    await createAnswers(finishAnswers);
  };

  return (
    <form onSubmit={onSubmit}>
      <input
        name="question"
        placeholder="whrite question..."
        value={newQuestion.question}
        onChange={handleChangeQuestion}
      ></input>
      <button type="button" onClick={addAnswer}>
        + add answer
      </button>
      {answers.map((answer) => (
        <div key={answer.id}>
          <input
            name="answer"
            placeholder="add answer..."
            value={answer.answer}
            onChange={(e) => handleChangeAnswer(answer.id, e)}
          ></input>
          <select
            id={"isTrue"}
            value={answer.isTrue}
            onChange={(e) => handleChangeAnswer(answer.id, e)}
            name={"isTrue"}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button type="button" onClick={() => deleteAnswer(answer.id)}>
            delete
          </button>
        </div>
      ))}
      <button type="submit">Save question</button>
    </form>
  );
};
