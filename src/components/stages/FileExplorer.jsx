import { useState } from 'react';
import { INITIAL_KIDS_FILES } from '../../data/pages.js';

function getExtension(filename) {
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop().toLowerCase() : '';
}

export default function FileExplorer({ onNavigate }) {
  const [files, setFiles] = useState(() => INITIAL_KIDS_FILES.map((file) => ({ ...file })));
  const [draftNames, setDraftNames] = useState(() => INITIAL_KIDS_FILES.map((file) => file.name));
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
    const nextUnlocked = target.isKey ? ext === 'txt' : target.unlocked;

    setFiles((prev) =>
      prev.map((file, i) =>
        i === index ? { ...file, name: newName, unlocked: nextUnlocked } : file,
      ),
    );

    if (target.isKey) {
      if (ext === 'txt') {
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
          const extLabel = getExtension(file.name).toUpperCase();
          return (
            <div
              key={file.id}
              className="flex flex-wrap items-center gap-2 rounded-md border border-[#e1e4ec] bg-white px-2.5 py-2"
            >
              <span className="w-9 text-center font-mono text-[11px] text-[#66708c]">
                {extLabel}
              </span>
              <input
                type="text"
                className="input input-bordered input-sm h-auto min-w-[140px] flex-1 rounded border-[#cfd5e2] bg-[#fbfbfd] px-2 py-1 font-mono text-[13px] text-base-content"
                value={draftNames[index]}
                onChange={(e) => handleNameChange(index, e.target.value)}
                aria-label={`ファイル名 ${index + 1}`}
                spellCheck={false}
              />
              <button
                type="button"
                className="btn btn-xs h-auto min-h-0 rounded border-[#b9c1d4] bg-[#f2f4f8] px-2.5 py-1.5 font-normal text-base-content hover:bg-[#e5e9f2]"
                onClick={() => handleOpen(index)}
              >
                ひらく
              </button>
              <button
                type="button"
                className="btn btn-xs h-auto min-h-0 rounded border-[#b9c1d4] bg-[#f2f4f8] px-2.5 py-1.5 font-normal text-base-content hover:bg-[#e5e9f2]"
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
        <div className="mt-3 max-w-[560px] rounded-md bg-[#f3f1e6] p-3.5 text-base-content">
          <p className="m-0">{openedFile.body}</p>
          {openedFile.isKey && openedFile.unlocked && (
            <p className="mt-2.5 mb-0">
              <button
                type="button"
                className="btn btn-accent h-auto min-h-0 rounded-md px-4 py-2 text-[15px] font-bold"
                onClick={() => onNavigate('/goal')}
              >
                まきものを ひらく
              </button>
            </p>
          )}
        </div>
      )}
    </>
  );
}
