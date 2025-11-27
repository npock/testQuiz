/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const QuestionContext = createContext();

export const useQuestions = () => {
  return useContext(QuestionContext);
};

export const QuestionProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [question, setQuestion] = useState(null);
  const navigate = useNavigate();

  const fetchQuestions = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("http://localhost:3000/api/questions");
      if (!res.ok) {
        throw new Error("smth went wrong");
      }
      const data = await res.json();
      setQuestions(data);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setError(error);
      setIsLoading(false);
    }
  };

  const createQuestion = async (payload) => {
    try {
      const response = await fetch("http://localhost:3000/api/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error("Ошибка в запросе на сервер");
      }
      const newQuestion = await response.json();
      setQuestions((prevQuestions) => [...prevQuestions, newQuestion]);
      setQuestion(newQuestion);
      return newQuestion;
    } catch (error) {
      console.log(error);
      setError(error.message);
    }
  };

  const updateQuestionById = async (id, payload) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/questions/${id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json;charset=utf-8" },
          body: JSON.stringify({
            ...payload,
          }),
        }
      );
      if (!response.ok) {
        throw new Error("Ошибка в запросе на сервер");
      }
      const data = await response.json();
      setQuestions(
        questions.map((question) => (question._id === id ? data : question))
      );
    } catch (error) {
      setError(error);
    }
  };

  const deleteQuestionById = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/questions/${id}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json;charset=utf-8" },
        }
      );
      if (!response.ok) {
        throw new Error("Ошибка в запросе на сервер");
      }
      setQuestions(questions.filter((question) => question._id !== id));

      navigate("/questions", { replace: true });
    } catch (error) {
      setError(error);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <QuestionContext
      value={{
        questions,
        updateQuestionById,
        deleteQuestionById,
        createQuestion,
        question,
      }}
    >
      {isLoading ? <div>Loading...</div> : children}
    </QuestionContext>
  );
};
