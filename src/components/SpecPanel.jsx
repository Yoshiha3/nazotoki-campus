export default function SpecPanel({ visible, fullUrl, resolved }) {
  if (!visible) {
    return null;
  }

  const page = resolved.page;
  const spec = page.spec ?? {};
  const target = resolved.course?.target ?? spec.target ?? '-';

  return (
    <aside
      aria-label="仕様メモ"
      className="rounded-lg border border-dashed border-[#e9b52b] bg-[#25345c] px-4 py-3.5 text-[13px] text-[#e9ecf5]"
    >
      <h3 className="mb-2 font-display text-base font-normal text-[#e9b52b]">
        仕様メモ：{page.id}　{page.title}
      </h3>
      <dl className="m-0 grid grid-cols-1 gap-x-3 gap-y-1 sm:grid-cols-[7em_1fr]">
        <dt className="text-[#9aa6c8]">URL</dt>
        <dd className="m-0 min-w-0 break-words">
          <code className="rounded bg-[#16203a] px-1.5 py-0.5 font-mono text-[13px] text-[#ffe08a]">
            {fullUrl}
          </code>
        </dd>
        <dt className="text-[#9aa6c8]">対象</dt>
        <dd className="m-0 min-w-0 break-words">{target}</dd>
        {page.type && (
          <>
            <dt className="text-[#9aa6c8]">種別</dt>
            <dd className="m-0 min-w-0 break-words">
              <code className="rounded bg-[#16203a] px-1.5 py-0.5 font-mono text-[12px] text-[#c9d1ea]">
                {page.type}
              </code>
            </dd>
          </>
        )}
        <dt className="text-[#9aa6c8]">正解・操作</dt>
        <dd className="m-0 min-w-0 break-words">{spec.ans ?? '-'}</dd>
        <dt className="text-[#9aa6c8]">学べること</dt>
        <dd className="m-0 min-w-0 break-words">{spec.learn ?? '-'}</dd>
        <dt className="text-[#9aa6c8]">ヒント文</dt>
        <dd className="m-0 min-w-0 break-words">{page.hint}</dd>
        {spec.note && (
          <>
            <dt className="text-[#9aa6c8]">運営メモ</dt>
            <dd className="m-0 min-w-0 break-words">{spec.note}</dd>
          </>
        )}
      </dl>
    </aside>
  );
}
