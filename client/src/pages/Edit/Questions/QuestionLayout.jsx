import { Outlet, useLocation, useParams } from "react-router-dom";

export function QuestionLayout() {
  const { id } = useParams();
  const location = useLocation();
  return (
    <div className="">
      <div className="">
        <h2 className="">Question {id}</h2>
        <p className="">Current location: {location.pathname}</p>

        {/* Здесь будут вложенные страницы */}
        <div className="">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
