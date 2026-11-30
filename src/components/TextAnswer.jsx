const TextAnswer = ({ questionId }) => {
  const textareaId = `${questionId}-answer`;

  return (
    <div className="field">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea id={textareaId} name={questionId} rows="4" />
    </div>
  );
};

export default TextAnswer;
