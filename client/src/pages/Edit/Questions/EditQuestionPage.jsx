import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Answer } from "../Answers/Answer";
import { useAnswers } from "../../../providers/AnswerProvider";
import { QuestionEdit } from "./QuestionEdit";

export const EditQuestionPage = () => {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [question, setQuestion] = useState(null);

  const navigate = useNavigate();

  const { answersByIds } = useAnswers();

  const getQuestionById = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/questions/${id}`);
      if (!response.ok) {
        throw new Error("Ошибка в запросе на сервер");
      }
      const data = await response.json();
      setQuestion(data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
      setError(error);
    }
  };

  useEffect(() => {
    getQuestionById(id);
  }, [id]);

  if (isLoading) {
    return <span>...loading</span>;
  }
  if (error) {
    return <span>{error}</span>;
  }

  return (
    <div className="">
      <h3 className="">Question Profile</h3>

      <div className="">
        Вопрос:
        <QuestionEdit question={question} />
        Ответы:
        <ul>
          {answersByIds(id).map((answer) => (
            <li key={answer._id}>
              <Answer answer={answer} />
            </li>
          ))}
        </ul>
        <button className="" onClick={() => navigate(-1)}>
          back
        </button>
      </div>
    </div>
  );
};
