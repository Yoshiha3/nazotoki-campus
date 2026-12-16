import { APP_SUBTITLE, APP_TITLE, SCHOOL_NAME } from '../data/common.js';
import { ROUTE_NAMES } from '../data/courses/index.js';

export default function Header({ route, elapsedText, hints, specMode, onToggleSpec }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
      <div>
        <div className="text-[11px] tracking-[0.14em] text-night-muted">
          {SCHOOL_NAME} ／ {APP_SUBTITLE}
        </div>
        <h1 className="m-0 font-display text-[26px] leading-tight tracking-wider text-white">
          {APP_TITLE}
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2 tabular-nums">
        <span className="inline-flex items-center rounded-full border border-night-line bg-night-2 px-2.5 py-1 text-xs text-[#c9d1ea]">
          ルート <b className="ml-1 font-bold text-yama">{ROUTE_NAMES[route] ?? '未選択'}</b>
        </span>
        <span className="inline-flex items-center rounded-full border border-night-line bg-night-2 px-2.5 py-1 text-xs text-[#c9d1ea]">
          タイム <b className="ml-1 font-bold text-yama">{elapsedText}</b>
        </span>
        <span className="inline-flex items-center rounded-full border border-night-line bg-night-2 px-2.5 py-1 text-xs text-[#c9d1ea]">
          ヒント <b className="ml-1 font-bold text-yama">{hints}</b>
        </span>
        <button
          type="button"
          className={`inline-flex cursor-pointer items-center rounded-full border px-3 py-1 text-xs transition-colors ${
            specMode
              ? 'border-yama bg-yama text-yama-ink hover:bg-yama/90'
              : 'border-yama bg-transparent text-yama hover:bg-yama/15'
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
