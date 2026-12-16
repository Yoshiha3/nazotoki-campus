import { COURSES, getCourseStartPath } from '../data/courses/index.js';

export default function GlobalNav({ currentPath, resolved, onNavigate }) {
  const navItems = [
    { id: 'home', label: 'ホーム', path: '/' },
    ...COURSES.map((course) => ({
      id: course.id,
      label: course.label,
      path: getCourseStartPath(course.id),
    })),
    { id: 'goal', label: 'ゴール', path: '/goal' },
  ];

  const isStageOrAux = resolved.kind === 'stage' || resolved.kind === 'aux';
  const stageLabel = resolved.stageIndex
    ? `ステージ ${resolved.stageIndex} / ${resolved.totalStages}`
    : resolved.stage?.title;

  return (
    <div className="flex flex-col gap-1.5">
      <nav
        aria-label="グローバルナビゲーション"
        className="flex flex-wrap items-center gap-1.5"
      >
        {navItems.map((item) => {
          const isActive =
            (item.id === 'home' && resolved.kind === 'home') ||
            (item.id === 'goal' && resolved.kind === 'goal') ||
            (resolved.course && resolved.course.id === item.id);

          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9b52b] ${
                isActive
                  ? 'border-[#e9b52b] bg-[#25345c] font-bold text-[#ffe08a]'
                  : 'border-[#3a4a78] bg-[#1c2846] text-[#c9d1ea] hover:border-[#6a7fb3] hover:text-white'
              }`}
              onClick={() => onNavigate(item.path)}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {isStageOrAux && resolved.course && (
        <nav aria-label="パンくずリスト" className="text-xs text-[#9aa6c8]">
          <ol className="m-0 flex flex-wrap items-center gap-1.5 list-none p-0">
            <li>
              <button
                type="button"
                className="cursor-pointer border-0 bg-transparent p-0 text-xs text-[#c9d1ea] underline hover:text-white"
                onClick={() => onNavigate('/')}
              >
                ホーム
              </button>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <button
                type="button"
                className="cursor-pointer border-0 bg-transparent p-0 text-xs text-[#c9d1ea] underline hover:text-white"
                onClick={() => onNavigate(getCourseStartPath(resolved.course.id))}
              >
                {resolved.course.label}
              </button>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="text-[#ffe08a]">
              {stageLabel}
            </li>
          </ol>
        </nav>
      )}

      {!isStageOrAux && currentPath !== '/' && (
        <nav aria-label="パンくずリスト" className="text-xs text-[#9aa6c8]">
          <ol className="m-0 flex flex-wrap items-center gap-1.5 list-none p-0">
            <li>
              <button
                type="button"
                className="cursor-pointer border-0 bg-transparent p-0 text-xs text-[#c9d1ea] underline hover:text-white"
                onClick={() => onNavigate('/')}
              >
                ホーム
              </button>
            </li>
            <li aria-hidden="true">›</li>
            <li aria-current="page" className="text-[#ffe08a]">
              {resolved.page.title}
            </li>
          </ol>
        </nav>
      )}
    </div>
  );
}
