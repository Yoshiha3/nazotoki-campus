import { useEffect, useRef, useState } from 'react';
import { normalizeAnswer } from '../utils/format.js';

const TRANSITION_DELAY_MS = 1100;

export default function AnswerForm({
  answers,
  nextPath,
  placeholder,
  ariaLabel,
  buttonLabel,
  inputMode,
  explain,
  onNavigate,
}) {
  const [value, setValue] = useState('');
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
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (answers.includes(normalizeAnswer(value))) {
      const okText = explain ? `正解！　${explain}` : '正解！';
      setFeedback({ type: 'ok', text: okText });
      timerRef.current = setTimeout(() => {
        onNavigate(nextPath);
      }, TRANSITION_DELAY_MS);
    } else {
      setFeedback({
        type: 'ng',
        text: value.trim() ? 'ちがうみたい。もう一度！' : 'なにか入力してね。',
      });
    }
  };

  return (
    <>
      <form className="mt-4 flex max-w-[460px] flex-wrap gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          className="input input-bordered h-auto min-w-[160px] flex-1 rounded-md border-[#b9c1d4] bg-white px-3 py-2 text-[15px] text-base-content focus:outline-2 focus:outline-offset-2 focus:outline-[#e9b52b]"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          inputMode={inputMode}
          aria-label={ariaLabel}
          autoComplete="off"
        />
        <button
          type="submit"
          className="btn btn-primary h-auto min-h-0 rounded-md px-4 py-2 text-[15px] font-bold"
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
