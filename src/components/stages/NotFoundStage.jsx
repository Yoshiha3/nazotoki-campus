export default function NotFoundStage({ path, canGoBack, onBack, onGoHome }) {
  return (
    <div className="font-mono">
      <div className="font-display text-[64px] leading-none text-[#c9cedb]">404</div>
      <h2 className="mt-2 mb-2 font-sans text-xl font-bold text-base-content">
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
          className="btn btn-sm h-auto min-h-0 rounded-md border-[#b9c1d4] bg-white px-3.5 py-2 text-sm text-base-content hover:bg-[#eef1f8]"
          disabled={!canGoBack}
          onClick={onBack}
        >
          ← 戻る
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm h-auto min-h-0 rounded-md px-3.5 py-2 text-sm font-bold"
          onClick={onGoHome}
        >
          ホームへ
        </button>
      </div>
    </div>
  );
}
