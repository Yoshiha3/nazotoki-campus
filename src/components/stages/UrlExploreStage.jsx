export default function UrlExploreStage({ config, onNavigate }) {
  if (!config?.actionButton) {
    return null;
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        className="btn-accent"
        onClick={() => onNavigate(config.actionButton.nextPath)}
      >
        {config.actionButton.label}
      </button>
    </div>
  );
}
