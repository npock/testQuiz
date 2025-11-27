import { useState } from "react";
import { useQuestions } from "../../../providers/QuestionsProvider";
import { FormSave } from "../components/FormSave";
import { FormUpdateDelete } from "../components/FormUpdateDelete";

export const QuestionEdit = ({ question }) => {
  const [isEdit, setIsEdit] = useState(false);
  const [data, setData] = useState(question);
  const { updateQuestionById, deleteQuestionById } = useQuestions();

  const handleEdit = () => {
    setIsEdit((prevState) => !prevState);
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  return (
    <>
      <div>
        {isEdit ? (
          <>
            <FormSave
              data={data}
              onChange={onChange}
              handleEdit={handleEdit}
              update={updateQuestionById}
              name={"question"}
            />
          </>
        ) : (
          <>
            <FormUpdateDelete
              name={"question"}
              data={data}
              handleEdit={handleEdit}
              deleteQA={deleteQuestionById}
            />
          </>
        )}
      </div>
    </>
  );
};
