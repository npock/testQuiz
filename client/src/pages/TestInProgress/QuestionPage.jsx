import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAnswers } from "../../providers/AnswerProvider";
import { useQuestions } from "../../providers/QuestionsProvider";

export const QuestionPage = () => {
  const navigate = useNavigate();

  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [trueCount, setTrueCount] = useState(0);
  const { answersByIds } = useAnswers();
  const { questions } = useQuestions();

  const idOfQuestion = questions[currentIndex]._id;

  // const getQuestionById = async (id) => {
  //   try {
  //     const response = await fetch(`http://localhost:3000/api/questions/${id}`);
  //     if (!response.ok) {
  //       throw new Error("Ошибка в запросе на сервер");
  //     }
  //     const data = await response.json();
  //     setQuestion(data);
  //     setIsLoading(false);
  //   } catch (error) {
  //     console.log(error);
  //     setIsLoading(false);
  //     setError(error);
  //   }
  // };

  const handleChange = (event, answer) => {
    setSelectedAnswer({ id: event.target.value, ...answer });
  };

  function formatDate(date) {
    let day = date.getDate();
    let month = date.getMonth() + 1;
    let year = date.getFullYear();
    let hours = date.getHours();
    let minutes = date.getMinutes();

    if (hours < 10) {
      hours = "0" + hours;
    }
    if (minutes < 10) {
      minutes = "0" + minutes;
    }

    if (day < 10) {
      day = "0" + day;
    }
    if (month < 10) {
      month = "0" + month;
    }

    year = year % 100;
    if (year < 10) {
      year = "0" + year;
    }

    return `${day}.${month}.${year} ${hours}:${minutes}`;
  }

  const handleNext = () => {
    const result = `${trueCount + (selectedAnswer.isTrue ? 1 : 0)}/${
      questions.length
    }`;
    if (selectedAnswer.isTrue) {
      setTrueCount((count) => count + 1);
      localStorage.setItem("testTrueAnswers", JSON.stringify(result));
    }

    const nextIndex = currentIndex + 1;

    if (nextIndex < questions.length) {
      setCurrentIndex((count) => count + 1);
      setSelectedAnswer(null);
    } else {
      const today = new Date();
      const formattedDateTime = formatDate(today);

      const historyJSON = localStorage.getItem("historyOfTest");
      const historyArray = historyJSON ? JSON.parse(historyJSON) : [];

      const newRecord = {
        score: result,
        date: formattedDateTime,
      };
      historyArray.push(newRecord);

      localStorage.setItem("historyOfTest", JSON.stringify(historyArray));

      navigate("/results", { replace: true });
    }
  };

  return (
    <div className="">
      <div className="">
        <h1>Вопрос: {questions[currentIndex].question}</h1>

        <div>
          {answersByIds(idOfQuestion).map((answer) => (
            <div key={answer._id}>
              <label>
                <input
                  type="radio"
                  name="answer"
                  value={answer._id}
                  checked={selectedAnswer === answer._id}
                  onChange={(e) => handleChange(e, answer)}
                />
                {answer.answer}
              </label>
            </div>
          ))}
        </div>
        <button onClick={handleNext} disabled={!selectedAnswer}>
          {currentIndex === questions.length - 1
            ? "Завершить тест"
            : "Следующий вопрос"}
        </button>
      </div>
    </div>
  );
};
