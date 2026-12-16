import { APP_SUBTITLE, APP_TITLE, SCHOOL_NAME } from '../data/common.js';
import { ROUTE_NAMES } from '../data/courses/index.js';

export default function Header({ route, elapsedText, hints, specMode, onToggleSpec }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
      <div>
        <div className="text-[11px] tracking-[0.14em] text-[#9aa6c8]">
          {SCHOOL_NAME} ／ {APP_SUBTITLE}
        </div>
        <h1 className="m-0 font-display text-[26px] leading-tight tracking-wider text-white">
          {APP_TITLE}
        </h1>
      </div>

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
