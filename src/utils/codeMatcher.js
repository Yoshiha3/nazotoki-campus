const VALID_VISIBLE_DISPLAY_VALUES = new Set([
  'block',
  'inline',
  'inline-block',
  'flex',
  'inline-flex',
  'grid',
  'inline-grid',
  'table',
  'table-cell',
  'list-item',
  'contents',
  'flow-root',
  'initial',
  'revert',
  'unset',
]);

/**
 * C系言語の行コメント・ブロックコメントを除去する。
 */
export function stripCodeComments(code) {
  return String(code ?? '')
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/\/\/.*$/gm, '');
}

/**
 * CSS のブロックコメントを除去する。
 */
export function stripCssComments(css) {
  return String(css ?? '').replace(/\/\*[\s\S]*?\*\//g, ' ');
}

function toRegExp(pattern) {
  return pattern instanceof RegExp ? pattern : new RegExp(pattern);
}

function compact(text) {
  return String(text ?? '').replace(/\s+/g, '');
}

/**
 * C言語などのコード修正ステージを、実行せずに文字列パターンで判定する。
 */
export function evaluateCodeMatch(code, config) {
  const stripped = stripCodeComments(code);

  const requiredPatterns = config.requiredPatterns ?? [];
  const hasAllRequired = requiredPatterns.every((pattern) => toRegExp(pattern).test(stripped));
  if (!hasAllRequired) {
    return {
      status: 'error',
      output: '',
      message: config.syntaxErrorMessage ?? 'コンパイルエラー：必要な構文が崩れているようだ。',
    };
  }

  let target = stripped;
  if (config.extractPattern) {
    const match = stripped.match(toRegExp(config.extractPattern));
    if (!match) {
      return {
        status: 'error',
        output: '',
        message: config.syntaxErrorMessage ?? 'コンパイルエラー：必要な構文が見つかりません。',
      };
    }
    target = match[1] ?? match[0];
  }

  const normalizedTarget = compact(target);
  const accepted = (config.acceptedPatterns ?? []).map(compact);

  if (accepted.includes(normalizedTarget)) {
    return {
      status: 'ok',
      output: config.successOutput ?? '',
      message: config.successMessage ?? '正解！',
    };
  }

  for (const item of config.unmodifiedCases ?? []) {
    if (compact(item.pattern) === normalizedTarget) {
      return {
        status: 'mismatch',
        output: item.output ?? '',
        message: item.message ?? 'もう一度コードを見直してみよう。',
      };
    }
  }

  return {
    status: 'mismatch',
    output: config.defaultFailOutput ?? '',
    message: config.defaultFailMessage ?? '期待する出力にならないようだ。条件を見直してみよう。',
  };
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * CSS 編集ステージを、DOM に注入せず文字列解析で判定する。
 */
export function evaluateCssMatch(css, config) {
  const stripped = stripCssComments(css).trim();
  const selector = config.selector ?? '.door';
  const property = (config.targetProperty ?? 'display').toLowerCase();

  const openBraces = (stripped.match(/\{/g) ?? []).length;
  const closeBraces = (stripped.match(/\}/g) ?? []).length;
  if (!stripped || openBraces === 0 || openBraces !== closeBraces) {
    return {
      status: 'error',
      visible: false,
      message: 'CSS の構文エラー：{ と } の対応を確認しよう。',
    };
  }

  const blockRegex = new RegExp(`${escapeRegExp(selector)}\\s*\\{([^}]*)\\}`, 'gi');
  const blocks = [...stripped.matchAll(blockRegex)];
  if (blocks.length === 0) {
    return {
      status: 'error',
      visible: false,
      message: `セレクタ ${selector} が見つかりません。`,
    };
  }

  // 後勝ちルールに合わせ、対象セレクタ内の宣言を順に走査して最後の値を採用する
  const propRegex = new RegExp(`(?:^|;)\\s*${escapeRegExp(property)}\\s*:\\s*([^;]+)`, 'gi');
  let lastValue = null;
  for (const block of blocks) {
    for (const match of block[1].matchAll(propRegex)) {
      lastValue = match[1].replace(/\s*!important\s*$/i, '').trim().toLowerCase();
    }
  }

  if (lastValue === null || VALID_VISIBLE_DISPLAY_VALUES.has(lastValue)) {
    return {
      status: 'visible',
      visible: true,
      message: config.visibleMessage ?? '扉が表示された！クリックして先へ進もう。',
    };
  }

  if (lastValue === 'none') {
    return {
      status: 'hidden',
      visible: false,
      message: config.hiddenMessage ?? 'まだ扉は隠れたままだ（display: none）。',
    };
  }

  return {
    status: 'invalid',
    visible: false,
    message:
      config.invalidMessage ??
      `「${property}: ${lastValue}」では表示できないようだ（例：block などに変えてみよう）。`,
  };
}
