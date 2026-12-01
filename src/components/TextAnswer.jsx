const TextAnswer = ({ questionId }) => {
  const campo = `question-${questionId}-answer`;

  return (
    <div className="field">
      <label htmlFor={campo}>Tu respuesta</label>
      <textarea id={campo} name={`question-${questionId}`} rows="4" />
    </div>
  );
};

export default TextAnswer;
