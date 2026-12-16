export default function QueryGateStage({ config, query, onNavigate }) {
  const paramName = config.paramName ?? 'admin';
  const expectedValue = config.expectedValue ?? 'true';
  const allValues = query.getAll(paramName);
  const isDuplicate = allValues.length > 1;
  const currentValue = allValues.length === 1 ? allValues[0] : null;
  const isOpen = !isDuplicate && currentValue === expectedValue;

  const displayValue = isDuplicate
    ? `${allValues.join(', ')}（重複指定は無効）`
    : (currentValue ?? '（なし）');

  return (
    <>
      <div
        className={`mt-3 flex max-w-[560px] items-center gap-3.5 rounded-lg border p-4 ${
          isOpen ? 'border-[#b5dcc5] bg-[#e6f4ec]' : 'border-[#efc3b8] bg-[#fbeae6]'
        }`}
      >
        <span className="font-display text-[22px]">
          {isOpen ? (config.openTitle ?? '開門') : (config.closedTitle ?? '閉門')}
        </span>
        <span>
          現在の権限：
          <b className="font-mono text-[13px]">
            {paramName}={displayValue}
          </b>
          <br />
          {isOpen
            ? (config.openMessage ?? '管理者として認識された。')
            : (config.closedMessage ?? '一般ユーザーは通行できません。')}
        </span>
      </div>

      {isOpen && (
        <>
          {config.openNote && <p className="mt-3.5 mb-3 max-w-[62ch]">{config.openNote}</p>}
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center rounded-md bg-yama px-4 py-2 text-[15px] font-bold text-yama-ink transition-colors hover:bg-yama/90"
            onClick={() => onNavigate(config.nextPath)}
          >
            {config.buttonLabel ?? '門をくぐる'}
          </button>
        </>
      )}
    </>
  );
}
