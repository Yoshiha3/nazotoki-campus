import { describe, it, expect } from 'vitest';
import {
  B64_ENCODED,
  B64_TARGET,
  INITIAL_KIDS_FILES,
  PAGES,
  ROUTES,
  getPageMeta,
} from '../data/pages.js';

describe('pages metadata', () => {
  it('Base64エンコード定数がターゲットパスと一致する', () => {
    expect(atob(B64_ENCODED)).toBe(B64_TARGET);
  });

  it('全ステージ定義が必須フィールド (title, hint, src, spec) を持つ', () => {
    const expectedPaths = [
      '/',
      '/kids/start',
      '/kids/room1',
      '/kids/room2',
      '/kids/room3',
      '/mid/start',
      '/mid/lab',
      '/robots.txt',
      '/mid/vault-7f3a',
      '/high/start',
      '/high/forge',
      '/high/gate',
      '/goal',
    ];

    expect(Object.keys(PAGES)).toEqual(expectedPaths);

    for (const path of expectedPaths) {
      const page = PAGES[path];
      expect(page.title).toBeTruthy();
      expect(page.hint).toBeTruthy();
      expect(page.src).toBeTruthy();
      expect(page.spec.id).toBeTruthy();
      expect(page.spec.learn).toBeTruthy();
    }
  });

  it('3つのルートカード定義と各ルート開始ページが対応している', () => {
    expect(ROUTES).toHaveLength(3);
    for (const route of ROUTES) {
      expect(PAGES[`/${route.id}/start`]).toBeDefined();
    }
  });

  it('初級ファイル一覧に鍵付きファイルが1つ含まれる', () => {
    const keyFiles = INITIAL_KIDS_FILES.filter((f) => f.isKey);
    expect(keyFiles).toHaveLength(1);
    expect(keyFiles[0].name).toBe('たからばこ.lock');
  });

  it('未定義パスに対して 404 メタデータとエラーコンソールを返す', () => {
    const nf = getPageMeta('/admin');
    expect(nf.isNotFound).toBe(true);
    expect(nf.title).toBe('404');
    expect(nf.console).toEqual([['error', 'GET /admin 404 (Not Found)']]);
    expect(nf.spec.id).toBe('404');
  });
});
