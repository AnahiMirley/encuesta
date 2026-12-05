const TextAnswer = ({ questionId }) => {
  const campo = `question-${questionId}-answer`;

  const handleChange = (event) => {
    console.log(`Pregunta ${questionId}:`, event.target.value);
  };

  return (
    <div className="field">
      <label htmlFor={campo}>Tu respuesta</label>
      <textarea id={campo} name={`question-${questionId}`} rows="4" onChange={handleChange} />
    </div>
  );
};

export default TextAnswer;
