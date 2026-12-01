const ChoiceOption = ({ questionId, option }) => {
  const campo = `question-${questionId}-${option.value}`;

  return (
    <div className="choice-option">
      <input id={campo} type="radio" name={`question-${questionId}`} value={option.value} />
      <label htmlFor={campo}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
