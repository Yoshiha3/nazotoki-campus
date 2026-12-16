export default function UrlExploreStage({ config, onNavigate }) {
  if (!config?.actionButton) {
    return null;
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        className="btn btn-accent h-auto min-h-0 rounded-md px-4 py-2 text-[15px] font-bold"
        onClick={() => onNavigate(config.actionButton.nextPath)}
      >
        {config.actionButton.label}
      </button>
    </div>
  );
}
