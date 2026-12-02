import { useEffect, useRef, useState } from 'react';
import { INITIAL_VAULT_CODE, evaluateVaultCode } from '../../utils/vaultEvaluator.js';

const TRANSITION_DELAY_MS = 1100;

export default function VaultEditor({ onNavigate }) {
  const [code, setCode] = useState(INITIAL_VAULT_CODE);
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
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const result = evaluateVaultCode(code);
    if (result.status === 'opened') {
      setFeedback({ type: 'ok', text: result.message });
      timerRef.current = setTimeout(() => {
        onNavigate('/goal');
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
    setCode(INITIAL_VAULT_CODE);
    setFeedback({ type: 'idle', text: '' });
  };

  return (
    <>
      <textarea
        className="textarea min-h-[220px] w-full max-w-[620px] resize-y rounded-md border-[#2a3350] bg-[#141b2e] p-3 font-mono text-[13px] leading-relaxed text-[#dfe6ff] focus:outline-2 focus:outline-offset-2 focus:outline-[#e9b52b]"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        aria-label="プログラム"
      />
      <div className="mt-2.5 flex flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-accent h-auto min-h-0 rounded-md px-4 py-2 text-[15px] font-bold"
          onClick={handleRun}
        >
          ▶ 実行
        </button>
        <button
          type="button"
          className="btn btn-primary h-auto min-h-0 rounded-md px-4 py-2 text-[15px] font-bold"
          onClick={handleReset}
        >
          元に戻す
        </button>
      </div>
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
