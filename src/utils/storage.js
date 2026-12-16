export const PLAY_STORAGE_KEY = 'nazotoki.play';
export const STORAGE_VERSION = 1;

function isValidPlayRecord(data, validRouteIds) {
  if (!data || typeof data !== 'object') return false;
  if (data.version !== STORAGE_VERSION) return false;
  if (typeof data.routeId !== 'string' || !data.routeId) return false;
  if (validRouteIds && !validRouteIds.has(data.routeId)) return false;
  if (typeof data.startedAt !== 'number' || !Number.isFinite(data.startedAt)) return false;
  if (data.endedAt !== null && (typeof data.endedAt !== 'number' || !Number.isFinite(data.endedAt))) {
    return false;
  }
  if (!Array.isArray(data.hintStageIds) || !data.hintStageIds.every((id) => typeof id === 'string')) {
    return false;
  }
  return true;
}

export function createPlayRecord(routeId, now = Date.now()) {
  return {
    version: STORAGE_VERSION,
    routeId,
    startedAt: now,
    endedAt: null,
    hintStageIds: [],
  };
}

export function calculateElapsedMs(record, now = Date.now()) {
  if (!record || typeof record.startedAt !== 'number') {
    return null;
  }
  return Math.max(0, (record.endedAt ?? now) - record.startedAt);
}

export function loadPlayRecord(validRouteIds) {
  try {
    const raw = window.sessionStorage.getItem(PLAY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!isValidPlayRecord(parsed, validRouteIds)) {
      window.sessionStorage.removeItem(PLAY_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    try {
      window.sessionStorage.removeItem(PLAY_STORAGE_KEY);
    } catch {
      // sessionStorage が使えない環境はメモリ動作へフォールバックする
    }
    return null;
  }
}

export function savePlayRecord(record) {
  try {
    if (!record) {
      window.sessionStorage.removeItem(PLAY_STORAGE_KEY);
      return;
    }
    window.sessionStorage.setItem(PLAY_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // プライベートブラウズ等で保存不能でもアプリを止めない
  }
}

export function clearPlayRecord() {
  try {
    window.sessionStorage.removeItem(PLAY_STORAGE_KEY);
  } catch {
    // 無視してメモリ上で継続
  }
}
