/**
 * 回答入力のゆれを吸収して正規化する。
 * 全角→半角 (NFKC)・前後空白除去・小文字化・カタカナ→ひらがな・
 * 「、」→「,」・空白/括弧/かぎ括弧/引用符の除去を行う。
 */
export function normalizeAnswer(input) {
  return String(input ?? '')
    .normalize('NFKC')
    .trim()
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .replace(/、/g, ',')
    .replace(/[\s()（）「」『』"'`]+/g, '');
}

/**
 * 経過ミリ秒を MM:SS 形式に整形する。
 */
export function formatElapsedTime(ms) {
  if (typeof ms !== 'number' || Number.isNaN(ms) || ms < 0) {
    return '00:00';
  }
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * ソース文字列を通常テキストと HTML コメント部分に分割する。
 * React 側で dangerouslySetInnerHTML を使わずに安全にハイライト表示するために用いる。
 */
export function splitHtmlComments(source) {
  const text = String(source ?? '');
  const parts = [];
  const regex = /(<!--[\s\S]*?-->)/g;
  let lastIndex = 0;

  for (const match of text.matchAll(regex)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      parts.push({ text: text.slice(lastIndex, start), isComment: false });
    }
    parts.push({ text: match[0], isComment: true });
    lastIndex = start + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push({ text: text.slice(lastIndex), isComment: false });
  }

  return parts;
}
