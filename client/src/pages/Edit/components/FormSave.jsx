export const FormSave = ({ onChange, handleEdit, data, update, name }) => {
  const onSave = async () => {
    await update(data.id, data).finally(() => handleEdit());
  };

  return (
    <div>
      <input value={data[name]} name={name} onChange={onChange} />
      <button onClick={onSave}> save</button>
      <button onClick={handleEdit}> cancel</button>
    </div>
  );
};
