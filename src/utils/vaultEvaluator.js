export const INITIAL_VAULT_CODE = `// 金庫の制御プログラム
const user = "student";
const isTeacher = false;

if (isTeacher) {
  openVault();   // 金庫を開ける
} else {
  showMessage("先生しか開けられません");
}`;

/**
 * 中級 M-3 金庫制御プログラムを安全に静的判定する（eval を使わない）。
 */
export function evaluateVaultCode(code) {
  const stripped = String(code ?? '').replace(/\/\/.*$/gm, '');
  const conditionMatch = stripped.match(/if\s*\(([^)]*)\)/);

  if (!conditionMatch || !/openVault\s*\(\s*\)/.test(stripped)) {
    return {
      status: 'error',
      message: 'SyntaxError: if文か openVault() が見つかりません。',
    };
  }

  const isTeacherTrue = /isTeacher\s*=\s*true\b/.test(stripped);
  const compactCondition = conditionMatch[1].replace(/\s/g, '');

  const opened =
    (compactCondition === 'isTeacher' && isTeacherTrue) ||
    compactCondition === 'true' ||
    compactCondition === '1' ||
    (compactCondition === '!isTeacher' && !isTeacherTrue) ||
    /user===?["']student["']/.test(compactCondition);

  if (opened) {
    return {
      status: 'opened',
      message: 'openVault() … 金庫が開いた！ 中に地図が入っている。',
    };
  }

  return {
    status: 'denied',
    message: '> 先生しか開けられません',
  };
}
