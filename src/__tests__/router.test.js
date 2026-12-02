import { describe, it, expect } from 'vitest';
import { DOMAIN, ROUTE_NAMES, parseUrl } from '../utils/router.js';

describe('parseUrl', () => {
  it('ドメイン付きフルURLをパスとクエリに分解する', () => {
    const result = parseUrl(`${DOMAIN}/high/gate?admin=true`);
    expect(result.path).toBe('/high/gate');
    expect(result.query.get('admin')).toBe('true');
    expect(result.full).toBe('/high/gate?admin=true');
  });

  it('ドメイン省略や先頭スラッシュなしの入力を受け入れる', () => {
    expect(parseUrl('/robots.txt').path).toBe('/robots.txt');
    expect(parseUrl('robots.txt').path).toBe('/robots.txt');
    expect(parseUrl('  /kids/room3/  ').path).toBe('/kids/room3');
  });

  it('別ドメインURLでもホスト部分を除去してパスを抽出する', () => {
    expect(parseUrl('http://example.com/mid/lab').path).toBe('/mid/lab');
    expect(parseUrl('HTTPS://NINJA-NET.KTC/GOAL').path).toBe('/goal');
  });

  it('ルート短縮表記を /start へ補完する', () => {
    expect(parseUrl('/kids').path).toBe('/kids/start');
    expect(parseUrl('/mid/').path).toBe('/mid/start');
    expect(parseUrl('/HIGH').path).toBe('/high/start');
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

  it('複数クエリパラメータを保持する', () => {
    const result = parseUrl('/high/gate?admin=false&mode=test');
    expect(result.query.get('admin')).toBe('false');
    expect(result.query.get('mode')).toBe('test');
    expect(result.full).toBe('/high/gate?admin=false&mode=test');
  });

  it('ROUTE_NAMES に全3ルートが定義されている', () => {
    expect(ROUTE_NAMES).toEqual({ kids: '初級', mid: '中級', high: '上級' });
  });
});
