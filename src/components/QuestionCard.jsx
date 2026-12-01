import formatProgress from "../utils/formatProgress.js";

// QuestionCard no sabe qué recibe como children: radios (ChoiceOption) o un texto (TextAnswer).
const QuestionCard = ({ question, number, total, children }) => {
  const progreso = `question-${question.id}-progress`;

  return (
    <fieldset className="question-card" aria-describedby={progreso}>
      <legend>
        {question.text}
        {question.required ? <span className="required"> (obligatoria)</span> : null}
      </legend>
      <p id={progreso} className="progress">
        {formatProgress(number, total)}
      </p>
      <div className="question-body">{children}</div>
    </fieldset>
  );
};

export default QuestionCard;
