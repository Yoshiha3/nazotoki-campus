import { useEffect, useState } from 'react';
import StageRenderer from './stages/StageRenderer.jsx';
import { DOMAIN } from '../utils/router.js';
import { splitHtmlComments } from '../utils/format.js';

const TABS = [
  { id: 'page', label: 'ページ' },
  { id: 'src', label: 'ソースを表示' },
  { id: 'console', label: 'コンソール' },
  { id: 'hint', label: 'ヒント' },
];

export default function BrowserFrame({
  current,
  resolved,
  activeTab,
  canGoBack,
  canGoForward,
  viewKey,
  playRecord,
  elapsedText,
  hints,
  onBack,
  onForward,
  onReload,
  onNavigate,
  onSelectTab,
  onSelectCourse,
  onRestart,
}) {
  const fullUrlWithDomain = `${DOMAIN}${current.full}`;
  const [addressInput, setAddressInput] = useState(fullUrlWithDomain);

  useEffect(() => {
    setAddressInput(fullUrlWithDomain);
  }, [fullUrlWithDomain, viewKey]);

  const handleAddressKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      onNavigate(addressInput);
      event.currentTarget.blur();
    }
  };

  const pageMeta = resolved.page;
  const consoleLines = [
    ['log', `Navigated to ${fullUrlWithDomain}`],
    ...(pageMeta.consoleLogs ?? []),
  ];

  return (
    <section
      aria-label="ブラウザウィンドウ"
      className="overflow-hidden rounded-[10px] bg-base-200 text-base-content shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
    >
      <div className="flex items-center gap-1.5 bg-base-300 px-2.5 py-2">
        <button
          type="button"
          className="btn btn-ghost btn-square h-8 min-h-0 w-8 rounded-md text-base hover:bg-[#c3cadb] disabled:bg-transparent disabled:opacity-35"
          aria-label="戻る"
          disabled={!canGoBack}
          onClick={onBack}
        >
          ←
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-square h-8 min-h-0 w-8 rounded-md text-base hover:bg-[#c3cadb] disabled:bg-transparent disabled:opacity-35"
          aria-label="進む"
          disabled={!canGoForward}
          onClick={onForward}
        >
          →
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-square h-8 min-h-0 w-8 rounded-md text-base hover:bg-[#c3cadb]"
          aria-label="再読み込み"
          onClick={onReload}
        >
          ↻
        </button>
        <input
          type="text"
          className="input input-bordered h-auto min-w-0 flex-1 rounded-full border-[#b9c1d4] bg-white px-3 py-1.5 font-mono text-[13px] text-base-content focus:outline-2 focus:outline-offset-1 focus:outline-[#e9b52b]"
          value={addressInput}
          onChange={(e) => setAddressInput(e.target.value)}
          onKeyDown={handleAddressKeyDown}
          spellCheck={false}
          autoComplete="off"
          aria-label="アドレスバー"
        />
      </div>

      <div
        role="tablist"
        aria-label="表示切替"
        className="flex gap-0.5 overflow-x-auto border-b border-[#b9c1d4] bg-base-300 px-2.5"
      >
        {TABS.map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`cursor-pointer rounded-t-md border-0 px-3.5 py-1.5 text-xs whitespace-nowrap transition-colors ${
                isSelected
                  ? 'bg-base-100 font-bold text-base-content'
                  : 'bg-transparent text-[#66708c] hover:text-base-content'
              }`}
              onClick={() => onSelectTab(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        key={`${viewKey}-${activeTab}`}
        className="view-fade min-h-[380px] bg-base-100 px-[clamp(16px,4vw,40px)] py-7 text-[15px] leading-[1.7]"
      >
        {activeTab === 'page' && (
          <StageRenderer
            resolved={resolved}
            current={current}
            playRecord={playRecord}
            elapsedText={elapsedText}
            hints={hints}
            canGoBack={canGoBack}
            onSelectCourse={onSelectCourse}
            onNavigate={onNavigate}
            onRestart={onRestart}
            onBack={onBack}
          />
        )}

        {activeTab === 'src' && (
          <>
            <div className="mb-1.5 text-[11px] tracking-[0.14em] text-[#66708c]">
              view-source:{fullUrlWithDomain}
            </div>
            <pre className="m-0 font-mono text-[13px] break-all whitespace-pre-wrap text-[#2a3350]">
              {splitHtmlComments(pageMeta.sourceHtml).map((part, idx) =>
                part.isComment ? (
                  <span key={idx} className="font-semibold text-success">
                    {part.text}
                  </span>
                ) : (
                  <span key={idx}>{part.text}</span>
                ),
              )}
            </pre>
          </>
        )}

        {activeTab === 'console' && (
          <>
            <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
              Console
            </div>
            {consoleLines.map(([level, text], idx) => (
              <div
                key={idx}
                className={`border-b border-dashed border-[#dde1ea] py-1 font-mono text-[13px] break-all ${
                  level === 'error'
                    ? 'text-error'
                    : level === 'warn'
                      ? 'text-[#9c6f00]'
                      : 'text-base-content'
                }`}
              >
                <span className="inline-block min-w-[4.5em] text-[#66708c]">{level}</span>
                {text}
              </div>
            ))}
          </>
        )}

        {activeTab === 'hint' && (
          <>
            <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
              ヒント
            </div>
            <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal">
              {pageMeta.title}
            </h2>
            <div className="mt-4 max-w-[62ch] border-l-[3px] border-[#e9b52b] bg-[#fff8e2] px-3.5 py-2.5 text-sm">
              {pageMeta.hint}
            </div>
            <p className="mt-3 text-[13px] text-[#66708c]">
              ヒントを見た回数はステージごとに初回のみ加算され、ゴールに表示されます。
            </p>
          </>
        )}
      </div>
    </section>
  );
}
