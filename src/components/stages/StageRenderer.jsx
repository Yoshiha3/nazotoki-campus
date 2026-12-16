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
              className="inline-block max-w-full rounded-md border border-[#d5dae6] bg-[#eef1f8] px-4 py-3 font-mono text-base break-all text-base-content"
            >
              {block.text}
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
            className="btn btn-xs h-auto min-h-0 rounded border-[#c69112] bg-white px-2.5 py-1 text-xs font-bold text-[#4a3700] hover:bg-[#fef2c7]"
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
