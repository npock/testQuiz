import { Link } from "react-router-dom";
import { useQuestions } from "../../../providers/QuestionsProvider";

export const Questions = () => {
  const { questions } = useQuestions();

  return (
    <>
      Вопросы
      <ul>
        {questions.map((question) => (
          <li key={question._id}>
            <Link to={`/questions/${question._id}`}>{question.question}</Link>
          </li>
        ))}
      </ul>
      <Link to={"/createquestion"}>Create new question</Link>
    </>
  );
};
