export const DOMAIN = 'https://ninja-net.ktc';
const VALID_DOMAIN_PREFIX = /^https?:\/\/ninja-net\.ktc(?=$|[/?])/i;

/**
 * 仮想パスを比較用に正規化する（先頭スラッシュ付与・小文字化・末尾スラッシュ除去）。
 */
export function normalizePath(rawPath) {
  let path = String(rawPath ?? '').trim();
  if (!path.startsWith('/')) {
    path = `/${path}`;
  }

  let decoded = path;
  try {
    decoded = decodeURIComponent(path);
  } catch {
    // 不正なパーセントエンコードでもアプリを落とさず、そのまま404扱いにする
  }

  let normalized = decoded.toLowerCase().replace(/\/{2,}/g, '/');
  if (normalized.length > 1) {
    normalized = normalized.replace(/\/+$/, '');
  }
  return normalized || '/';
}

/**
 * アドレスバー入力をパースし、正規化済みパス・クエリパラメータ・フルパスを返す。
 * ドメイン省略・末尾スラッシュ・大文字小文字を吸収する。
 */
export function parseUrl(input) {
  let raw = String(input ?? '').trim();

  if (VALID_DOMAIN_PREFIX.test(raw)) {
    raw = raw.replace(VALID_DOMAIN_PREFIX, '');
  }

  const qIndex = raw.indexOf('?');
  const rawPath = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
  const queryString = qIndex >= 0 ? raw.slice(qIndex + 1) : '';
  const path = normalizePath(rawPath);

  return {
    path,
    query: new URLSearchParams(queryString),
    full: path + (queryString ? `?${queryString}` : ''),
  };
}
