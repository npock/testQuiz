import { useState } from "react";
import { FormSave } from "../components/FormSave";
import { FormUpdateDelete } from "../components/FormUpdateDelete";
import { useAnswers } from "../../../providers/AnswerProvider";

export const Answer = ({ answer }) => {
  const [data, setData] = useState(answer);
  const [isEdit, setIsEdit] = useState(false);
  const { updateAnswerById, deleteAnswerById } = useAnswers();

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
              update={updateAnswerById}
              name={"answer"}
            />
          </>
        ) : (
          <>
            <FormUpdateDelete
              name={"answer"}
              data={data}
              handleEdit={handleEdit}
              deleteQA={deleteAnswerById}
            />
          </>
        )}
      </div>
    </>
  );
};
