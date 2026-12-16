import { describe, it, expect } from 'vitest';
import { DOMAIN, normalizePath, parseUrl } from '../utils/router.js';

describe('normalizePath', () => {
  it('先頭スラッシュ補完・小文字化・末尾スラッシュ除去を行う', () => {
    expect(normalizePath('kids/room3/')).toBe('/kids/room3');
    expect(normalizePath('/JHS/52351857/')).toBe('/jhs/52351857');
    expect(normalizePath('/')).toBe('/');
    expect(normalizePath('')).toBe('/');
  });
});

describe('parseUrl', () => {
  it('ドメイン付きフルURLをパスとクエリに分解する', () => {
    const result = parseUrl(`${DOMAIN}/adults/7682cce6/?admin=true`);
    expect(result.path).toBe('/adults/7682cce6');
    expect(result.query.get('admin')).toBe('true');
    expect(result.full).toBe('/adults/7682cce6?admin=true');
  });

  it('ドメイン省略や先頭スラッシュなしの入力を受け入れる', () => {
    expect(parseUrl('/robots.txt').path).toBe('/robots.txt');
    expect(parseUrl('robots.txt').path).toBe('/robots.txt');
    expect(parseUrl('  /kids/room3/  ').path).toBe('/kids/room3');
  });

  it('別ドメインURLでもホスト部分を除去してパスを抽出する', () => {
    expect(parseUrl('http://example.com/adults/archive-7f3a/').path).toBe('/adults/archive-7f3a');
    expect(parseUrl('HTTPS://NINJA-NET.KTC/GOAL/').path).toBe('/goal');
  });

  it('空文字やルートスラッシュは / を返す', () => {
    expect(parseUrl('').path).toBe('/');
    expect(parseUrl('   ').path).toBe('/');
    expect(parseUrl('/').path).toBe('/');
  });

  it('不正なパーセントエンコードでも例外を投げず安全に処理する', () => {
    const result = parseUrl('/%E0%A4%A');
    expect(result.path).toBe('/%e0%a4%a');
    expect(result.full).toBe('/%e0%a4%a');
  });

  it('同名クエリパラメータの重複を getAll で保持する', () => {
    const result = parseUrl('/adults/7682cce6?admin=false&admin=true');
    expect(result.query.getAll('admin')).toEqual(['false', 'true']);
  });
});
