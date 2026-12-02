import { describe, it, expect } from 'vitest';
import { INITIAL_VAULT_CODE, evaluateVaultCode } from '../utils/vaultEvaluator.js';

describe('evaluateVaultCode', () => {
  it('初期コードのまま実行すると拒否される', () => {
    const res = evaluateVaultCode(INITIAL_VAULT_CODE);
    expect(res.status).toBe('denied');
    expect(res.message).toContain('先生しか開けられません');
  });

  it('isTeacher を true に書き換えると開錠される', () => {
    const modified = INITIAL_VAULT_CODE.replace('isTeacher = false', 'isTeacher = true');
    const res = evaluateVaultCode(modified);
    expect(res.status).toBe('opened');
    expect(res.message).toContain('金庫が開いた');
  });

  it('if 条件を true / 1 / !isTeacher / user === "student" に変えても開錠される', () => {
    expect(evaluateVaultCode(INITIAL_VAULT_CODE.replace('if (isTeacher)', 'if (true)')).status).toBe('opened');
    expect(evaluateVaultCode(INITIAL_VAULT_CODE.replace('if (isTeacher)', 'if (1)')).status).toBe('opened');
    expect(evaluateVaultCode(INITIAL_VAULT_CODE.replace('if (isTeacher)', 'if (!isTeacher)')).status).toBe('opened');
    expect(
      evaluateVaultCode(INITIAL_VAULT_CODE.replace('if (isTeacher)', 'if (user === "student")')).status,
    ).toBe('opened');
    expect(
      evaluateVaultCode(INITIAL_VAULT_CODE.replace('if (isTeacher)', "if (user == 'student')")).status,
    ).toBe('opened');
  });

  it('isTeacher = true かつ if (!isTeacher) の場合は拒否される', () => {
    const code = INITIAL_VAULT_CODE
      .replace('isTeacher = false', 'isTeacher = true')
      .replace('if (isTeacher)', 'if (!isTeacher)');
    expect(evaluateVaultCode(code).status).toBe('denied');
  });

  it('コメント内の isTeacher = true には反応しない', () => {
    const code = `${INITIAL_VAULT_CODE}\n// isTeacher = true`;
    expect(evaluateVaultCode(code).status).toBe('denied');
  });

  it('if 文または openVault() を消すと SyntaxError を返す', () => {
    expect(evaluateVaultCode('openVault();').status).toBe('error');
    expect(evaluateVaultCode('if (true) { showMessage("hi"); }').status).toBe('error');
    expect(evaluateVaultCode('').status).toBe('error');
  });
});
