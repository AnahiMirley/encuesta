// 03-09: la opción ya no guarda nada; avisa hacia arriba con onAnswer.
const ChoiceOption = ({ questionId, option, onAnswer }) => {
  const campo = `question-${questionId}-${option.value}`;

  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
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
