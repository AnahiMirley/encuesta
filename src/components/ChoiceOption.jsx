const ChoiceOption = ({ questionId, option }) => {
  const campo = `question-${questionId}-${option.value}`;

  // 03-08: el manejador se define dentro del componente y se pasa SIN paréntesis.
  const handleChange = (event) => {
    console.log(`Pregunta ${questionId}:`, event.target.value);
  };

  return (
    <div className="choice-option">
      <input
        id={campo}
        type="radio"
        name={`question-${questionId}`}
        value={option.value}
        onChange={handleChange}
      />
      <label htmlFor={campo}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
