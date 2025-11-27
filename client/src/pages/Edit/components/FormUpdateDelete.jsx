export const FormUpdateDelete = ({ data, handleEdit, name, deleteQA }) => {
  const onDelete = async () => {
    await deleteQA(data._id);
  };

  return (
    <div>
      {<div>{data[name]}</div>}

      <button onClick={handleEdit}>update</button>

      <button onClick={onDelete}>delete</button>
    </div>
  );
};
