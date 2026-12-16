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
      className="rounded-lg border border-dashed border-yama bg-night-2 px-4 py-3.5 text-[13px] text-night-ink"
    >
      <h3 className="mb-2 font-display text-base font-normal text-yama">
        仕様メモ：{page.id}　{page.title}
      </h3>
      <dl className="m-0 grid grid-cols-1 gap-x-3 gap-y-1 sm:grid-cols-[7em_1fr]">
        <dt className="text-night-muted">URL</dt>
        <dd className="m-0 min-w-0 break-words">
          <code className="rounded bg-[#16203a] px-1.5 py-0.5 font-mono text-[13px] text-[#ffe08a]">
            {fullUrl}
          </code>
        </dd>
        <dt className="text-night-muted">対象</dt>
        <dd className="m-0 min-w-0 break-words">{target}</dd>
        {page.type && (
          <>
            <dt className="text-night-muted">種別</dt>
            <dd className="m-0 min-w-0 break-words">
              <code className="rounded bg-[#16203a] px-1.5 py-0.5 font-mono text-[12px] text-[#c9d1ea]">
                {page.type}
              </code>
            </dd>
          </>
        )}
        <dt className="text-night-muted">正解・操作</dt>
        <dd className="m-0 min-w-0 break-words">{spec.ans ?? '-'}</dd>
        <dt className="text-night-muted">学べること</dt>
        <dd className="m-0 min-w-0 break-words">{spec.learn ?? '-'}</dd>
        <dt className="text-night-muted">ヒント文</dt>
        <dd className="m-0 min-w-0 break-words">{page.hint}</dd>
        {spec.note && (
          <>
            <dt className="text-night-muted">運営メモ</dt>
            <dd className="m-0 min-w-0 break-words">{spec.note}</dd>
          </>
        )}
      </dl>
    </aside>
  );
}
