import React, { createContext, useContext, useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AnswerContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAnswers = () => {
  return useContext(AnswerContext);
};

export const AnswerProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [answers, setAnswers] = useState([]);

  const navigate = useNavigate();

  const fetchAnswers = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:3000/api/answers");
      if (!res.ok) {
        throw new Error("smth went wrong");
      }
      const data = await res.json();
      setAnswers(data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setError(error);
      setIsLoading(false);
    }
  };

  const answersByIds = (idOfQuestion) => {
    return answers.filter((answer) => answer.forQuestion === idOfQuestion);
  };

  const updateAnswerById = async (id, payload) => {
    try {
      const response = await fetch(`http://localhost:3000/api/answers/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json;charset=utf-8" },
        body: JSON.stringify({
          ...payload,
        }),
      });
      if (!response.ok) {
        throw new Error("Ошибка в запросе на сервер");
      }
      const data = await response.json();
      setAnswers(answers.map((answer) => (answer._id === id ? data : answer)));
    } catch (error) {
      setError(error);
    }
  };

  const deleteAnswerById = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/answers/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json;charset=utf-8" },
      });
      if (!response.ok) {
        throw new Error("Ошибка в запросе на сервер");
      }
      setAnswers(answers.filter((answer) => answer._id !== id));
      // if (navigate) {
      //   navigate("/questions");
      // }
    } catch (error) {
      console.error("ОБЩАЯ ОШИБКА CATCH:", error);
      setError(error);
    }
  };

  const createAnswers = async (payload) => {
    try {
      const response = await fetch("http://localhost:3000/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error("Ошибка в запросе на сервер");
      }
      const newAnswers = await response.json();
      setAnswers((prevAnswers) => [...prevAnswers, ...newAnswers]);

      navigate("/questions");
    } catch (error) {
      console.log(error);
      setError(error);
    }
  };

  useEffect(() => {
    fetchAnswers();
  }, []);

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <AnswerContext
      value={{
        answers,
        answersByIds,
        updateAnswerById,
        deleteAnswerById,
        navigate,
        createAnswers,
      }}
    >
      {isLoading ? <div>Loading...</div> : children}
    </AnswerContext>
  );
};
