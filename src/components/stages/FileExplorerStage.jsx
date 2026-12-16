import { useState } from 'react';

function getExtension(filename) {
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
}

function getExtensionIcon(ext) {
  if (ext === 'lock') return '🔒';
  if (ext === 'txt') return '📄';
  if (ext === 'png' || ext === 'jpg' || ext === 'jpeg' || ext === 'gif') return '🖼️';
  return '📁';
}

export default function FileExplorerStage({ config, onNavigate }) {
  const unlockExtension = (config.unlockExtension ?? 'txt').toLowerCase();
  const initialFiles = config.files ?? [];

  const [files, setFiles] = useState(() =>
    initialFiles.map((file) => ({ ...file, unlocked: false })),
  );
  const [draftNames, setDraftNames] = useState(() => initialFiles.map((file) => file.name));
  const [feedback, setFeedback] = useState({ type: 'idle', text: '' });
  const [openedFile, setOpenedFile] = useState(null);

  const handleNameChange = (index, nextValue) => {
    setDraftNames((prev) => prev.map((name, i) => (i === index ? nextValue : name)));
  };

  const handleRename = (index) => {
    const newName = draftNames[index].trim();
    if (!newName) {
      setFeedback({ type: 'ng', text: 'なまえが からっぽだよ' });
      return;
    }

    const ext = getExtension(newName);
    const target = files[index];
    const nextUnlocked = target.isKey ? ext === unlockExtension : target.unlocked;

    setFiles((prev) =>
      prev.map((file, i) =>
        i === index ? { ...file, name: newName, unlocked: nextUnlocked } : file,
      ),
    );

    if (target.isKey) {
      if (ext === unlockExtension) {
        setFeedback({ type: 'ok', text: 'かぎが はずれた！「ひらく」を おしてみよう' });
      } else if (ext === 'lock') {
        setFeedback({ type: 'ng', text: 'まだ .lock のままだよ' });
      } else {
        setFeedback({
          type: 'ng',
          text: `「.${ext || 'なし'}」では ひらけないみたい`,
        });
      }
    } else {
      setFeedback({ type: 'idle', text: 'なまえを かえたよ' });
    }
  };

  const handleOpen = (index) => {
    const target = files[index];
    if (target.isKey && !target.unlocked) {
      setFeedback({ type: 'ng', text: '🔒 .lock ファイルは ひらけません' });
      setOpenedFile(null);
      return;
    }

    setFeedback({ type: 'idle', text: '' });
    setOpenedFile(target);
  };

  return (
    <>
      <div className="mt-3.5 flex max-w-[560px] flex-col gap-2">
        {files.map((file, index) => {
          const ext = getExtension(file.name);
          return (
            <div
              key={file.id}
              className="flex flex-wrap items-center gap-2 rounded-md border border-line-soft bg-white px-2.5 py-2"
            >
              <span
                aria-hidden="true"
                className="w-12 text-center font-mono text-[11px] text-muted"
              >
                {getExtensionIcon(ext)} {ext.toUpperCase()}
              </span>
              <input
                type="text"
                className="min-w-[140px] flex-1 rounded border border-[#cfd5e2] bg-[#fbfbfd] px-2 py-1 font-mono text-[13px] text-ink focus:outline-2 focus:outline-offset-1 focus:outline-yama"
                value={draftNames[index]}
                onChange={(e) => handleNameChange(index, e.target.value)}
                aria-label={`ファイル名 ${index + 1}`}
                spellCheck={false}
              />
              <button
                type="button"
                className="inline-flex cursor-pointer items-center justify-center rounded border border-line-strong bg-[#f2f4f8] px-2.5 py-1.5 text-xs text-ink transition-colors hover:bg-[#e5e9f2]"
                onClick={() => handleOpen(index)}
              >
                ひらく
              </button>
              <button
                type="button"
                className="inline-flex cursor-pointer items-center justify-center rounded border border-line-strong bg-[#f2f4f8] px-2.5 py-1.5 text-xs text-ink transition-colors hover:bg-[#e5e9f2]"
                onClick={() => handleRename(index)}
              >
                なまえをかえる
              </button>
            </div>
          );
        })}
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`mt-2 min-h-[1.6em] font-bold ${
          feedback.type === 'ok'
            ? 'text-success'
            : feedback.type === 'ng'
              ? 'text-error'
              : ''
        }`}
      >
        {feedback.text}
      </div>

      {openedFile && (
        <div className="mt-3 max-w-[560px] rounded-md bg-[#f3f1e6] p-3.5 text-ink">
          <p className="m-0">{openedFile.body}</p>
          {openedFile.isKey && openedFile.unlocked && (
            <p className="mt-2.5 mb-0">
              <button
                type="button"
                className="inline-flex cursor-pointer items-center justify-center rounded-md bg-yama px-4 py-2 text-[15px] font-bold text-yama-ink transition-colors hover:bg-yama/90"
                onClick={() => onNavigate(config.nextPath)}
              >
                {config.openButtonLabel ?? '次へ進む'}
              </button>
            </p>
          )}
        </div>
      )}
    </>
  );
}
