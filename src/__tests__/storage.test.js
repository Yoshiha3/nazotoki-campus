import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  PLAY_STORAGE_KEY,
  calculateElapsedMs,
  clearPlayRecord,
  createPlayRecord,
  loadPlayRecord,
  savePlayRecord,
} from '../utils/storage.js';

const validRoutes = new Set(['kids', 'jhs', 'students', 'adults']);

beforeEach(() => {
  window.sessionStorage.clear();
  vi.restoreAllMocks();
});

describe('storage (sessionStorage プレイ記録)', () => {
  it('記録を保存・復元できる', () => {
    const record = createPlayRecord('kids', 1000);
    savePlayRecord(record);

    const loaded = loadPlayRecord(validRoutes);
    expect(loaded).toEqual(record);
  });

  it('破損データや未知バージョンは削除して null を返す', () => {
    window.sessionStorage.setItem(PLAY_STORAGE_KEY, '{broken json');
    expect(loadPlayRecord(validRoutes)).toBeNull();
    expect(window.sessionStorage.getItem(PLAY_STORAGE_KEY)).toBeNull();

    window.sessionStorage.setItem(
      PLAY_STORAGE_KEY,
      JSON.stringify({ version: 99, routeId: 'kids', startedAt: 1, endedAt: null, hintStageIds: [] }),
    );
    expect(loadPlayRecord(validRoutes)).toBeNull();
    expect(window.sessionStorage.getItem(PLAY_STORAGE_KEY)).toBeNull();

    window.sessionStorage.setItem(
      PLAY_STORAGE_KEY,
      JSON.stringify({ version: 1, routeId: 'unknown', startedAt: 1, endedAt: null, hintStageIds: [] }),
    );
    expect(loadPlayRecord(validRoutes)).toBeNull();
  });

  it('clearPlayRecord はゲーム用キーだけを削除する', () => {
    window.sessionStorage.setItem('other.key', 'keep');
    savePlayRecord(createPlayRecord('jhs', 2000));
    clearPlayRecord();

    expect(window.sessionStorage.getItem(PLAY_STORAGE_KEY)).toBeNull();
    expect(window.sessionStorage.getItem('other.key')).toBe('keep');
  });

  it('sessionStorage が例外を投げても落ちずに動作を継続する', () => {
    const originalDescriptor = Object.getOwnPropertyDescriptor(window, 'sessionStorage');
    Object.defineProperty(window, 'sessionStorage', {
      configurable: true,
      get() {
        throw new Error('Blocked');
      },
    });

    try {
      expect(() => savePlayRecord(createPlayRecord('kids', 1000))).not.toThrow();
      expect(loadPlayRecord(validRoutes)).toBeNull();
      expect(() => clearPlayRecord()).not.toThrow();
    } finally {
      if (originalDescriptor) {
        Object.defineProperty(window, 'sessionStorage', originalDescriptor);
      }
    }
  });

  it('calculateElapsedMs は進行中・終了済み・負のずれを安全に計算する', () => {
    const running = createPlayRecord('kids', 10_000);
    expect(calculateElapsedMs(running, 15_000)).toBe(5_000);
    expect(calculateElapsedMs(running, 5_000)).toBe(0);

    const finished = { ...running, endedAt: 22_000 };
    expect(calculateElapsedMs(finished, 99_000)).toBe(12_000);
    expect(calculateElapsedMs(null, 10_000)).toBeNull();
  });
});
