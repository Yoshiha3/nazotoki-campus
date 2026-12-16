import { KTC_URL } from '../../data/common.js';
import { ROUTE_NAMES } from '../../data/courses/index.js';

export default function GoalStage({ playRecord, elapsedText, hints, onRestart }) {
  const hasRecord = Boolean(playRecord && playRecord.routeId);

  return (
    <div className="py-5 text-center">
      <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
        GOAL / クリア画面
      </div>
      <h2 className="font-display text-[clamp(34px,8vw,56px)] leading-[1.1] font-normal text-ink">
        ぬけ道を見つけた！
      </h2>

      {hasRecord ? (
        <div
          aria-label="プレイ記録"
          className="my-4.5 flex flex-wrap justify-center gap-2.5 tabular-nums"
        >
          <span className="inline-flex items-center rounded-full border border-[#d5dae6] bg-white px-3 py-1 text-xs text-ink">
            ルート <b className="ml-1 text-[#9c6f00]">{ROUTE_NAMES[playRecord.routeId] ?? '-'}</b>
          </span>
          <span className="inline-flex items-center rounded-full border border-[#d5dae6] bg-white px-3 py-1 text-xs text-ink">
            タイム <b className="ml-1 text-[#9c6f00]">{elapsedText}</b>
          </span>
          <span className="inline-flex items-center rounded-full border border-[#d5dae6] bg-white px-3 py-1 text-xs text-ink">
            ヒント <b className="ml-1 text-[#9c6f00]">{hints}</b> 回
          </span>
        </div>
      ) : (
        <p className="mx-auto my-3 max-w-[52ch] text-sm text-[#66708c]">
          コースを選んでステージ1から挑戦すると、タイムとヒント回数が記録されます。
        </p>
      )}

      <p className="mx-auto mb-1.5 max-w-[62ch]">
        近畿大学工業高等専門学校の公式サイトへ進んでみよう。
      </p>
      <a
        className="mt-2 inline-flex items-center justify-center rounded-lg bg-yama px-5.5 py-3 text-[15px] font-bold text-yama-ink no-underline transition-colors hover:bg-yama/90"
        href={KTC_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        近大高専のサイトへ →
      </a>
      <p className="mx-auto mt-4.5 mb-0">
        <button
          type="button"
          className="cursor-pointer text-info underline hover:opacity-80"
          onClick={onRestart}
        >
          別のルートに挑戦する
        </button>
      </p>
    </div>
  );
}
