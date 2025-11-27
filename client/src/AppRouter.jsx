import { createBrowserRouter } from "react-router-dom";
import { MainPage } from "./pages/MainPage/MainPage";
import { Questions } from "./pages/Edit/Questions/Questions";
import { EditQuestionPage } from "./pages/Edit/Questions/EditQuestionPage";
import { QuestionLayout } from "./pages/Edit/Questions/QuestionLayout";
import { RootLayout } from "../RootLoyout";
import { CreateQuestion } from "./pages/CreateQuestion/CreateQuestion";
import { QuestionPage } from "./pages/TestInProgress/QuestionPage";
import { ResultPage } from "./pages/ResultPage/ResultPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <MainPage />,
      },
      {
        path: "/test",
        element: <QuestionPage />,
      },

      {
        path: "/questions",
        element: <Questions />,
      },
      {
        path: "/questions/:id",
        element: <QuestionLayout />,
        children: [
          {
            index: true,

            element: <EditQuestionPage />,
          },
        ],
      },
      {
        path: "/createquestion",
        element: <CreateQuestion />,
      },
      {
        path: "/results",
        element: <ResultPage />,
      },
    ],
  },
]);

// export const AppRouter = () => {
// 	return <RouterProvider router={router} />;
// };
