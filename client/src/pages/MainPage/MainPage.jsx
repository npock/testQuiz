// import { useState } from "react";

import { Link } from "react-router-dom";

export const MainPage = () => {
  const historyOfTest = () => {
    const historyJSON = localStorage.getItem("historyOfTest");
    const historyArray = historyJSON ? JSON.parse(historyJSON) : [];
    return historyArray;
  };
  return (
    <>
      <Link to={"/test"}>Запустить</Link>
      <br />
      <Link to={"/questions"}>Редактировать</Link>
      <br />
      <span>История прохождений </span>
      {historyOfTest().map((test) => (
        <>
          <br />
          score:{test.score}
          date:{test.date}
        </>
      ))}
    </>
  );
};
