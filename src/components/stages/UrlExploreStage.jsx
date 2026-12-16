export default function UrlExploreStage({ config, onNavigate }) {
  if (!config?.actionButton) {
    return null;
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        className="inline-flex cursor-pointer items-center justify-center rounded-md bg-yama px-4 py-2 text-[15px] font-bold text-yama-ink transition-colors hover:bg-yama/90"
        onClick={() => onNavigate(config.actionButton.nextPath)}
      >
        {config.actionButton.label}
      </button>
    </div>
  );
}
