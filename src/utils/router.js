export const DOMAIN = 'https://ninja-net.ktc';

export const ROUTE_NAMES = {
  kids: '初級',
  mid: '中級',
  high: '上級',
};

const ROUTE_SHORTHANDS = new Set(['/kids', '/mid', '/high']);

/**
 * アドレスバー入力をパースし、正規化済みパス・クエリパラメータ・フルパスを返す。
 * ドメイン省略・末尾スラッシュ・大文字小文字・ルート短縮表記 (/kids 等) を吸収する。
 */
export function parseUrl(input) {
  let raw = String(input ?? '').trim();

  if (raw.toLowerCase().startsWith(DOMAIN)) {
    raw = raw.slice(DOMAIN.length);
  }
  raw = raw.replace(/^https?:\/\/[^/]+/i, '');

  if (!raw.startsWith('/')) {
    raw = `/${raw}`;
  }

  const qIndex = raw.indexOf('?');
  const rawPath = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
  const queryString = qIndex >= 0 ? raw.slice(qIndex + 1) : '';

  let decodedPath = rawPath;
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    // 不正なパーセントエンコードでもアプリを落とさず、そのまま404扱いにする
  }

  let path = decodedPath.toLowerCase();
  if (path.length > 1) {
    path = path.replace(/\/+$/, '');
  }
  if (!path) {
    path = '/';
  }
  if (ROUTE_SHORTHANDS.has(path)) {
    path = `${path}/start`;
  }

  return {
    path,
    query: new URLSearchParams(queryString),
    full: path + (queryString ? `?${queryString}` : ''),
  };
}
