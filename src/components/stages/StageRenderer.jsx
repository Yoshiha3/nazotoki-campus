import HomeStage from './HomeStage.jsx';
import GoalStage from './GoalStage.jsx';
import NotFoundStage from './NotFoundStage.jsx';
import TextInputStage from './TextInputStage.jsx';
import UrlExploreStage from './UrlExploreStage.jsx';
import FileExplorerStage from './FileExplorerStage.jsx';
import CssEditorStage from './CssEditorStage.jsx';
import CodeMatchStage from './CodeMatchStage.jsx';
import QueryGateStage from './QueryGateStage.jsx';
import { ROBOTS_TXT_CONTENT } from '../../data/common.js';
import { getCourseStartPath } from '../../data/courses/index.js';

/**
 * ステージ種別 (stage.type) と汎用UIコンポーネントの対応表。
 * 新しいギミックを増やしたい場合はここに1行追加するだけでよい。
 */
const STAGE_TYPE_COMPONENTS = {
  'text-input': TextInputStage,
  'url-explore': UrlExploreStage,
  'file-rename': FileExplorerStage,
  'css-edit': CssEditorStage,
  'code-match': CodeMatchStage,
  'query-gate': QueryGateStage,
};

function MatrixBracket({ rows }) {
  const normalizedRows = rows.map((row) => (Array.isArray(row) ? row : [row]));
  const cols = normalizedRows[0]?.length ?? 1;

  return (
    <div className="relative inline-flex items-center px-2.5 py-1.5 font-mono text-lg leading-snug text-ink tabular-nums">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-2 rounded-l-[2px] border-y-2 border-l-2 border-[#2a3350]"
      />
      <div
        className="grid gap-x-4 gap-y-1 text-right"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(1.25ch, auto))` }}
      >
        {normalizedRows.flatMap((row, rIdx) =>
          row.map((cell, cIdx) => <span key={`${rIdx}-${cIdx}`}>{cell}</span>),
        )}
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-2 rounded-r-[2px] border-y-2 border-r-2 border-[#2a3350]"
      />
    </div>
  );
}

function StageBlocks({ blocks }) {
  if (!blocks || blocks.length === 0) {
    return null;
  }

  return (
    <div className="mt-3 space-y-3">
      {blocks.map((block, index) => {
        if (block.kind === 'hidden-ink') {
          return (
            <div
              key={index}
              className="rounded-lg border border-[#e1e4ec] bg-white p-5 leading-[2.4]"
            >
              {block.before}
              <br />
              <span className="hidden-ink">{block.secret}</span>
              <br />
              {block.after}
            </div>
          );
        }

        if (block.kind === 'code') {
          return (
            <div
              key={index}
              className="max-w-[620px] overflow-x-auto rounded-lg border border-[#2a3350] bg-[#141b2e] p-4"
            >
              {block.label && (
                <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9aa6c8]">
                  {block.label}
                </div>
              )}
              <pre className="m-0 font-mono text-[13px] leading-relaxed text-[#dfe6ff]">
                <code>{block.content}</code>
              </pre>
            </div>
          );
        }

        if (block.kind === 'callout') {
          return (
            <div
              key={index}
              className="inline-block max-w-full rounded-md border border-[#d5dae6] bg-[#eef1f8] px-4 py-3 font-mono text-base break-all text-ink"
            >
              {block.text}
            </div>
          );
        }

        if (block.kind === 'matrix-product') {
          const resultRows = block.result ?? block.matrix.map(() => '?');
          return (
            <div
              key={index}
              role="group"
              aria-label="行列と列ベクトルの積"
              className="inline-flex max-w-full flex-wrap items-center gap-3 rounded-lg border border-[#d5dae6] bg-white px-5 py-4"
            >
              <MatrixBracket rows={block.matrix} />
              <span aria-hidden="true" className="font-mono text-lg text-[#66708c]">
                ×
              </span>
              <MatrixBracket rows={block.vector} />
              <span aria-hidden="true" className="font-mono text-lg text-[#66708c]">
                =
              </span>
              <MatrixBracket rows={resultRows} />
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}

export default function StageRenderer({
  resolved,
  current,
  playRecord,
  elapsedText,
  hints,
  canGoBack,
  onSelectCourse,
  onNavigate,
  onRestart,
  onBack,
}) {
  if (resolved.kind === 'home') {
    return <HomeStage onSelectCourse={onSelectCourse} />;
  }

  if (resolved.kind === 'goal') {
    return (
      <GoalStage
        playRecord={playRecord}
        elapsedText={elapsedText}
        hints={hints}
        onRestart={onRestart}
      />
    );
  }

  if (resolved.kind === 'robots') {
    return (
      <pre className="m-0 font-mono text-[13px] break-all whitespace-pre-wrap text-[#2a3350]">
        {ROBOTS_TXT_CONTENT}
      </pre>
    );
  }

  if (resolved.kind === 'not-found') {
    return (
      <NotFoundStage
        path={current.path}
        canGoBack={canGoBack}
        onBack={onBack}
        onGoHome={() => onNavigate('/')}
      />
    );
  }

  const { course, stage, stageIndex, totalStages, isFirstStage } = resolved;
  const StageComponent = STAGE_TYPE_COMPONENTS[stage.type];
  const eyebrow =
    stage.stageNumberLabel ??
    (stageIndex ? `${course.label} ${stageIndex} / ${totalStages}` : course.label);

  const isDirectMidStage =
    !isFirstStage && (!playRecord || playRecord.routeId !== course.id);
  const courseStartPath = getCourseStartPath(course.id);

  return (
    <>
      {isDirectMidStage && (
        <div
          role="note"
          className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#e9b52b] bg-[#fff8e2] px-3.5 py-2.5 text-sm text-[#4a3700]"
        >
          <span>
            このコースのタイム計測はまだ始まっていません。ステージ1から始めると記録できます。
          </span>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center rounded border border-[#c69112] bg-white px-2.5 py-1 text-xs font-bold text-[#4a3700] transition-colors hover:bg-[#fef2c7]"
            onClick={() => onNavigate(courseStartPath)}
          >
            {course.label} ステージ1へ
          </button>
        </div>
      )}

      <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
        {eyebrow}
      </div>
      <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
        {stage.title}
      </h2>

      {(stage.lead ?? []).map((paragraph, index) => (
        <p key={index} className="mb-3 max-w-[62ch]">
          {paragraph}
        </p>
      ))}

      <StageBlocks blocks={stage.blocks} />

      {StageComponent && (
        <StageComponent
          stage={stage}
          config={stage.config ?? {}}
          query={current.query}
          onNavigate={onNavigate}
        />
      )}
    </>
  );
}
