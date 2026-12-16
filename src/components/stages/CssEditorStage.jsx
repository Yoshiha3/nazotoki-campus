import { useState } from 'react';
import { evaluateCssMatch } from '../../utils/codeMatcher.js';

export default function CssEditorStage({ config, onNavigate }) {
  const initialCss = config.initialCss ?? '';
  const [css, setCss] = useState(initialCss);
  const [doorVisible, setDoorVisible] = useState(false);
  const [feedback, setFeedback] = useState({ type: 'idle', text: '' });

  const handleApply = () => {
    const result = evaluateCssMatch(css, config);
    setDoorVisible(result.visible);
    setFeedback({
      type: result.visible ? 'ok' : 'ng',
      text: result.visible && config.explanation ? `${result.message}　${config.explanation}` : result.message,
    });
  };

  const handleReset = () => {
    setCss(initialCss);
    setDoorVisible(false);
    setFeedback({ type: 'idle', text: '' });
  };

  return (
    <div className="mt-3.5 max-w-[620px]">
      <label className="mb-1 block text-xs font-bold text-[#66708c]" htmlFor="css-editor-input">
        CSS エディタ
      </label>
      <textarea
        id="css-editor-input"
        className="min-h-[140px] w-full resize-y rounded-md border border-[#2a3350] bg-[#141b2e] p-3 font-mono text-[13px] leading-relaxed text-[#dfe6ff] focus:outline-2 focus:outline-offset-2 focus:outline-yama"
        value={css}
        onChange={(e) => setCss(e.target.value)}
        spellCheck={false}
        aria-label="CSSコード"
      />
      <div className="mt-2.5 flex flex-wrap gap-2">
        <button
          type="button"
          className="inline-flex cursor-pointer items-center justify-center rounded-md bg-yama px-4 py-2 text-[15px] font-bold text-yama-ink transition-colors hover:bg-yama/90"
          onClick={handleApply}
        >
          適用
        </button>
        <button
          type="button"
          className="inline-flex cursor-pointer items-center justify-center rounded-md bg-ink px-4 py-2 text-[15px] font-bold text-white transition-colors hover:bg-ink/90"
          onClick={handleReset}
        >
          元に戻す
        </button>
      </div>

      <div
        aria-label="プレビュー領域"
        className="mt-4 rounded-lg border border-dashed border-[#b9c1d4] bg-white p-4"
      >
        <div className="mb-2 text-[11px] uppercase tracking-[0.12em] text-[#66708c]">
          Preview
        </div>
        {doorVisible ? (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center rounded-md bg-yama px-4 py-2.5 text-[15px] font-bold text-yama-ink transition-colors hover:bg-yama/90"
            onClick={() => onNavigate(config.nextPath)}
          >
            🚪 {config.doorLabel ?? '次の部屋への扉を開く'}
          </button>
        ) : (
          <p className="m-0 text-sm text-[#66708c]">
            （ここにあるはずの扉が非表示になっています）
          </p>
        )}
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`mt-2.5 min-h-[1.6em] font-bold ${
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
