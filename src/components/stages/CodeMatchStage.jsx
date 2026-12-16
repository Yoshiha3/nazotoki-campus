import { useEffect, useRef, useState } from 'react';
import { evaluateCodeMatch } from '../../utils/codeMatcher.js';
import { TRANSITION_DELAY_MS } from '../AnswerForm.jsx';

export default function CodeMatchStage({ config, onNavigate }) {
  const initialCode = config.initialCode ?? '';
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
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

  const handleRun = () => {
    if (solved) return;

    const result = evaluateCodeMatch(code, config);
    setOutput(result.output ?? '');

    if (result.status === 'ok') {
      setSolved(true);
      const okText = config.explanation
        ? `正解！　${config.explanation}`
        : `正解！　${result.message}`;
      setFeedback({ type: 'ok', text: okText });
      timerRef.current = setTimeout(() => {
        onNavigate(config.nextPath);
      }, TRANSITION_DELAY_MS);
    } else {
      setFeedback({ type: 'ng', text: result.message });
    }
  };

  const handleReset = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setSolved(false);
    setCode(initialCode);
    setOutput('');
    setFeedback({ type: 'idle', text: '' });
  };

  return (
    <div className="mt-3.5 max-w-[620px]">
      <label className="mb-1 block text-xs font-bold text-[#66708c]" htmlFor="code-editor-input">
        コードエディタ
      </label>
      <textarea
        id="code-editor-input"
        className="min-h-[220px] w-full resize-y rounded-md border border-[#2a3350] bg-[#141b2e] p-3 font-mono text-[13px] leading-relaxed text-[#dfe6ff] focus:outline-2 focus:outline-offset-2 focus:outline-yama disabled:opacity-65"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        aria-label="プログラム"
        disabled={solved}
      />
      <div className="mt-2.5 flex flex-wrap gap-2">
        <button
          type="button"
          className="inline-flex cursor-pointer items-center justify-center rounded-md bg-yama px-4 py-2 text-[15px] font-bold text-yama-ink transition-colors hover:bg-yama/90 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={handleRun}
          disabled={solved}
        >
          ▶ 実行
        </button>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center justify-center rounded-md bg-ink px-4 py-2 text-[15px] font-bold text-white transition-colors hover:bg-ink/90"
          onClick={handleReset}
        >
          元に戻す
        </button>
      </div>

      {output !== '' && (
        <div
          aria-label="実行出力"
          className="mt-3 rounded-md border border-[#d5dae6] bg-[#eef1f8] px-3.5 py-2 font-mono text-[13px] text-ink"
        >
          <span className="mr-2 text-[#66708c]">出力:</span>
          <b>{output}</b>
        </div>
      )}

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
    </div>
  );
}
