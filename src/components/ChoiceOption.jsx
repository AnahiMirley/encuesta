const ChoiceOption = ({ questionId, option }) => {
  const inputId = `${questionId}-${option.id}`;

  return (
    <div className="choice-option">
      <input id={inputId} type="radio" name={questionId} value={option.id} />
      <label htmlFor={inputId}>{option.text}</label>
    </div>
  );
};

export default ChoiceOption;
