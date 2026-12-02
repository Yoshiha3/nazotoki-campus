export default function SpecPanel({ visible, fullUrl, pageMeta }) {
  if (!visible) {
    return null;
  }

  const { spec, title, hint } = pageMeta;

  return (
    <aside
      aria-label="仕様メモ"
      className="rounded-lg border border-dashed border-[#e9b52b] bg-[#25345c] px-4 py-3.5 text-[13px] text-[#e9ecf5]"
    >
      <h3 className="mb-2 font-display text-base font-normal text-[#e9b52b]">
        仕様メモ：{spec.id}　{title}
      </h3>
      <dl className="m-0 grid grid-cols-1 gap-x-3 gap-y-1 sm:grid-cols-[7em_1fr]">
        <dt className="text-[#9aa6c8]">URL</dt>
        <dd className="m-0 min-w-0 break-words">
          <code className="rounded bg-[#16203a] px-1.5 py-0.5 font-mono text-[13px] text-[#ffe08a]">
            {fullUrl}
          </code>
        </dd>
        <dt className="text-[#9aa6c8]">対象</dt>
        <dd className="m-0 min-w-0 break-words">{spec.lv}</dd>
        <dt className="text-[#9aa6c8]">正解・操作</dt>
        <dd className="m-0 min-w-0 break-words">{spec.ans}</dd>
        <dt className="text-[#9aa6c8]">学べること</dt>
        <dd className="m-0 min-w-0 break-words">{spec.learn}</dd>
        <dt className="text-[#9aa6c8]">ヒント文</dt>
        <dd className="m-0 min-w-0 break-words">{hint}</dd>
        {spec.note && (
          <>
            <dt className="text-[#9aa6c8]">実装メモ</dt>
            <dd className="m-0 min-w-0 break-words">{spec.note}</dd>
          </>
        )}
      </dl>
    </aside>
  );
}
