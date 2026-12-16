import { describe, it, expect } from 'vitest';
import studentsCourse from '../data/courses/students.js';
import jhsCourse from '../data/courses/jhs.js';
import { evaluateCodeMatch, evaluateCssMatch } from '../utils/codeMatcher.js';

const s1Config = studentsCourse.stages[0].config;
const j2Config = jhsCourse.stages[1].config;

describe('evaluateCodeMatch (C言語文字列判定)', () => {
  it('初期コード（i < 10）は未修正として出力 45 を返す', () => {
    const result = evaluateCodeMatch(s1Config.initialCode, s1Config);
    expect(result.status).toBe('mismatch');
    expect(result.output).toBe('45');
  });

  it('i <= 10 や i < 11 や 10 >= i などの正しい修正パターンで正解・出力 55 を返す', () => {
    for (const fixedCond of ['i <= 10', 'i < 11', '10 >= i', '11 > i', 'i != 11']) {
      const code = s1Config.initialCode.replace('i < 10', fixedCond);
      const result = evaluateCodeMatch(code, s1Config);
      expect(result.status).toBe('ok');
      expect(result.output).toBe('55');
    }
  });

  it('コメントが含まれていても無視して判定する', () => {
    const code = s1Config.initialCode.replace('i < 10', '/* 10まで */ i <= 10');
    expect(evaluateCodeMatch(code, s1Config).status).toBe('ok');
  });

  it('骨格が壊れている場合はコンパイルエラーを返す', () => {
    const result = evaluateCodeMatch('int main() { return 0; }', s1Config);
    expect(result.status).toBe('error');
    expect(result.message).toContain('コンパイルエラー');
  });

  it('条件が誤っている場合（例: i < 100）は mismatch を返す', () => {
    const code = s1Config.initialCode.replace('i < 10', 'i < 100');
    const result = evaluateCodeMatch(code, s1Config);
    expect(result.status).toBe('mismatch');
  });
});

describe('evaluateCssMatch (CSS文字列判定)', () => {
  it('初期CSS（display: none）は非表示のままとなる', () => {
    const result = evaluateCssMatch(j2Config.initialCss, j2Config);
    expect(result.status).toBe('hidden');
    expect(result.visible).toBe(false);
  });

  it('display: block / flex / inline-block へ書き換えると表示状態になる', () => {
    for (const val of ['block', 'inline-block', 'flex', 'grid', 'block !important']) {
      const result = evaluateCssMatch(`.door { display: ${val}; }`, j2Config);
      expect(result.status).toBe('visible');
      expect(result.visible).toBe(true);
    }
  });

  it('display: none を削除またはコメントアウトしても表示状態になる', () => {
    expect(evaluateCssMatch('.door { }', j2Config).visible).toBe(true);
    expect(evaluateCssMatch('.door { /* display: none; */ }', j2Config).visible).toBe(true);
  });

  it('同じセレクタ内で後から上書きされた display 値を優先する（後勝ち）', () => {
    const visibleCss = '.door { display: none; display: block; }';
    const hiddenCss = '.door { display: block; display: none; }';
    expect(evaluateCssMatch(visibleCss, j2Config).visible).toBe(true);
    expect(evaluateCssMatch(hiddenCss, j2Config).visible).toBe(false);
  });

  it('構文エラーや無効な値では表示されない', () => {
    expect(evaluateCssMatch('.door { display: block;', j2Config).status).toBe('error');
    expect(evaluateCssMatch('.other { display: block; }', j2Config).status).toBe('error');
    expect(evaluateCssMatch('.door { display: invalid-val; }', j2Config).status).toBe('invalid');
  });
});
