import { ROUTE_NAMES } from '../utils/router.js';

export default function Header({ route, elapsedText, hints, specMode, onToggleSpec }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
      <h1 className="m-0 font-display text-[26px] leading-tight tracking-wider text-white">
        電脳忍法帖
        <small className="block font-sans text-xs tracking-[0.12em] text-[#9aa6c8]">
          サイトを探索して近大高専にたどり着け
        </small>
      </h1>

      <div className="flex flex-wrap items-center gap-2 tabular-nums">
        <span className="badge badge-sm h-auto rounded-full border-[#3a4a78] bg-[#25345c] px-2.5 py-1 text-xs text-[#c9d1ea]">
          ルート <b className="ml-1 font-bold text-[#e9b52b]">{ROUTE_NAMES[route] ?? '未選択'}</b>
        </span>
        <span className="badge badge-sm h-auto rounded-full border-[#3a4a78] bg-[#25345c] px-2.5 py-1 text-xs text-[#c9d1ea]">
          タイム <b className="ml-1 font-bold text-[#e9b52b]">{elapsedText}</b>
        </span>
        <span className="badge badge-sm h-auto rounded-full border-[#3a4a78] bg-[#25345c] px-2.5 py-1 text-xs text-[#c9d1ea]">
          ヒント <b className="ml-1 font-bold text-[#e9b52b]">{hints}</b>
        </span>
        <button
          type="button"
          className={`btn btn-xs h-auto min-h-0 rounded-full px-3 py-1 text-xs font-normal transition-colors ${
            specMode
              ? 'border-[#e9b52b] bg-[#e9b52b] text-[#3a2a00] hover:bg-[#dfb026]'
              : 'border-[#e9b52b] bg-transparent text-[#e9b52b] hover:bg-[#e9b52b]/15'
          }`}
          aria-pressed={specMode}
          onClick={onToggleSpec}
        >
          仕様モード
        </button>
      </div>
    </header>
  );
}
