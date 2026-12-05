const TextAnswer = ({ questionId, value, onAnswer }) => {
  const campo = `question-${questionId}-answer`;

  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div className="field">
      <label htmlFor={campo}>Tu respuesta</label>
      <textarea
        id={campo}
        name={`question-${questionId}`}
        rows="4"
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
