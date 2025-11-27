import { Outlet } from "react-router-dom";
import { AnswerProvider } from "./src/providers/AnswerProvider";
import { QuestionProvider } from "./src/providers/QuestionsProvider";

export const RootLayout = () => {
  return (
    <QuestionProvider>
      <AnswerProvider>
        <Outlet />
      </AnswerProvider>
    </QuestionProvider>
  );
};
