import { useEffect, useRef, useState } from 'react';
import { judgeAnswer } from '../utils/answerJudge.js';

export const TRANSITION_DELAY_MS = 2600;

export default function AnswerForm({
  answers,
  nextPath,
  placeholder = '答えを入力',
  ariaLabel = '答え',
  buttonLabel = '回答する',
  inputMode,
  explanation,
  onNavigate,
}) {
  const [value, setValue] = useState('');
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState({ type: 'idle', text: '' });
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (solved) return;

    const result = judgeAnswer(value, answers);
    if (result.status === 'correct') {
      setSolved(true);
      const okText = explanation ? `正解！　${explanation}` : '正解！';
      setFeedback({ type: 'ok', text: okText });
      timerRef.current = setTimeout(() => {
        onNavigate(nextPath);
      }, TRANSITION_DELAY_MS);
    } else {
      setFeedback({ type: 'ng', text: result.message });
    }
  };

  return (
    <>
      <form className="mt-4 flex max-w-[460px] flex-wrap gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          className="input input-bordered h-auto min-w-[160px] flex-1 rounded-md border-[#b9c1d4] bg-white px-3 py-2 text-[15px] text-base-content focus:outline-2 focus:outline-offset-2 focus:outline-[#e9b52b] disabled:opacity-65"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          inputMode={inputMode}
          aria-label={ariaLabel}
          autoComplete="off"
          disabled={solved}
        />
        <button
          type="submit"
          className="btn btn-primary h-auto min-h-0 rounded-md px-4 py-2 text-[15px] font-bold"
          disabled={solved}
        >
          {buttonLabel}
        </button>
      </form>
      <div
        role="status"
        aria-live="polite"
        className={`mt-2 min-h-[1.6em] font-bold ${
          feedback.type === 'ok'
            ? 'text-success'
            : feedback.type === 'ng'
              ? 'text-error'
              : ''
        }`}
      >
        {feedback.text}
      </div>
    </>
  );
}
