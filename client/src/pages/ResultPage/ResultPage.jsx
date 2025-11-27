import { Link } from "react-router-dom";

export const ResultPage = () => {
  const result = () => {
    return localStorage.getItem("testTrueAnswers");
  };
  return (
    <>
      <h1>Правильных ответов:{result()}</h1>
      <Link to={"/"}> на главную</Link>
      <Link to={"/test"}>Начать заново</Link>
    </>
  );
};
