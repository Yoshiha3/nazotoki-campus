export default function NotFoundStage({ path, canGoBack, onBack, onGoHome }) {
  return (
    <div className="font-mono">
      <div className="font-display text-[64px] leading-none text-[#c9cedb]">404</div>
      <h2 className="mt-2 mb-2 font-sans text-xl font-bold text-ink">
        ページが見つかりません
      </h2>
      <p className="mt-0 mb-3 text-sm">
        Not Found: <b>{path}</b> は存在しません。
      </p>
      <p className="font-sans text-sm text-[#4a5572]">
        道をまちがえたみたい。「戻る」か「ホームへ」、またはアドレスバーを見直そう。
      </p>
      <div className="mt-4 flex flex-wrap gap-2 font-sans">
        <button
          type="button"
          className="btn-sub"
          disabled={!canGoBack}
          onClick={onBack}
        >
          ← 戻る
        </button>
        <button
          type="button"
          className="btn-primary px-3.5 text-sm"
          onClick={onGoHome}
        >
          ホームへ
        </button>
      </div>
    </div>
  );
}
