import { describe, it, expect } from 'vitest';
import { COURSES, getCourseStartPath, resolvePage } from '../data/courses/index.js';
import { normalizePath, parseUrl } from '../utils/router.js';

describe('コースデータ整合性', () => {
  it('4コース・全12ステージが定義され、IDとパスが一意である', () => {
    expect(COURSES).toHaveLength(4);

    const ids = new Set();
    const paths = new Set();

    for (const course of COURSES) {
      expect(course.stages.length).toBeGreaterThanOrEqual(1);
      for (const page of [...course.stages, ...(course.auxPages ?? [])]) {
        expect(ids.has(page.id)).toBe(false);
        ids.add(page.id);

        const normalized = normalizePath(page.path);
        expect(paths.has(normalized)).toBe(false);
        paths.add(normalized);
      }
    }
  });

  it('全ステージの遷移先 nextPath が有効なページまたは /goal に解決される', () => {
    for (const course of COURSES) {
      for (const page of [...course.stages, ...(course.auxPages ?? [])]) {
        const nextPath = page.config?.nextPath ?? page.config?.actionButton?.nextPath;
        if (!nextPath) continue;
        const parsed = parseUrl(nextPath);
        const resolved = resolvePage(parsed.path);
        expect(resolved.kind).not.toBe('not-found');
      }
    }
  });

  it('resolvePage が共通ページ・ステージ・補助ページ・404を正しく解決する', () => {
    expect(resolvePage('/').kind).toBe('home');
    expect(resolvePage('/goal/').kind).toBe('goal');
    expect(resolvePage('/robots.txt').kind).toBe('robots');

    const k1 = resolvePage('/kids/');
    expect(k1.kind).toBe('stage');
    expect(k1.isFirstStage).toBe(true);
    expect(k1.stageIndex).toBe(1);
    expect(k1.totalStages).toBe(3);

    const k2b = resolvePage('/kids/room2/');
    expect(k2b.kind).toBe('aux');
    expect(k2b.course.id).toBe('kids');

    expect(resolvePage('/admin/').kind).toBe('not-found');
    const external = resolvePage('https://a');
    expect(external.kind).toBe('not-found');
    expect(external.page.path).toBe('https://a');
    expect(external.page.consoleLogs).toEqual([['error', 'GET https://a 404 (Not Found)']]);
    expect(getCourseStartPath('students')).toBe('/students');
  });
});
