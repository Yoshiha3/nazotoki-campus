import AnswerForm from '../AnswerForm.jsx';

export default function TextInputStage({ config, onNavigate }) {
  return (
    <AnswerForm
      answers={config.answers}
      nextPath={config.nextPath}
      placeholder={config.placeholder}
      ariaLabel={config.ariaLabel}
      buttonLabel={config.buttonLabel}
      inputMode={config.inputMode}
      explanation={config.explanation}
      onNavigate={onNavigate}
    />
  );
}
