// 03-10: los datos bajan (checked) y los eventos suben (onAnswer).
const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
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
        checked={checked}
        onChange={handleChange}
      />
      <label htmlFor={campo}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
