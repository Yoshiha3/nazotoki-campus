import { describe, it, expect } from 'vitest';
import { normalizeAnswer, formatElapsedTime, splitHtmlComments } from '../utils/format.js';

describe('normalizeAnswer', () => {
  it('カタカナをひらがなへ変換する', () => {
    expect(normalizeAnswer('ニンジャ')).toBe('にんじゃ');
    expect(normalizeAnswer('ﾆﾝｼﾞｬ')).toBe('にんじゃ');
  });

  it('全角英数字を半角小文字へ変換し、空白を除去する', () => {
    expect(normalizeAnswer(' ＫＴＣ ')).toBe('ktc');
    expect(normalizeAnswer('１０')).toBe('10');
    expect(normalizeAnswer('に ん\u3000じゃ')).toBe('にんじゃ');
  });

  it('null や undefined や空文字を安全に処理する', () => {
    expect(normalizeAnswer('')).toBe('');
    expect(normalizeAnswer(null)).toBe('');
    expect(normalizeAnswer(undefined)).toBe('');
    expect(normalizeAnswer(10)).toBe('10');
  });
});

describe('formatElapsedTime', () => {
  it('ミリ秒を MM:SS 形式に整形する', () => {
    expect(formatElapsedTime(0)).toBe('00:00');
    expect(formatElapsedTime(999)).toBe('00:00');
    expect(formatElapsedTime(1000)).toBe('00:01');
    expect(formatElapsedTime(65_000)).toBe('01:05');
    expect(formatElapsedTime(3_599_000)).toBe('59:59');
    expect(formatElapsedTime(3_600_000)).toBe('60:00');
  });

  it('負数・NaN・非数値を 00:00 にフォールバックする', () => {
    expect(formatElapsedTime(-5000)).toBe('00:00');
    expect(formatElapsedTime(Number.NaN)).toBe('00:00');
    expect(formatElapsedTime(null)).toBe('00:00');
  });
});

describe('splitHtmlComments', () => {
  it('HTMLコメント部分を分離して識別フラグを付ける', () => {
    const parts = splitHtmlComments('<h1>Hi</h1>\n<!-- secret -->\n<p>end</p>');
    expect(parts).toEqual([
      { text: '<h1>Hi</h1>\n', isComment: false },
      { text: '<!-- secret -->', isComment: true },
      { text: '\n<p>end</p>', isComment: false },
    ]);
  });

  it('複数コメントおよびコメントなし文字列を正しく処理する', () => {
    expect(splitHtmlComments('plain text')).toEqual([{ text: 'plain text', isComment: false }]);
    expect(splitHtmlComments('<!-- a --><!-- b -->')).toEqual([
      { text: '<!-- a -->', isComment: true },
      { text: '<!-- b -->', isComment: true },
    ]);
    expect(splitHtmlComments('')).toEqual([]);
  });
});
