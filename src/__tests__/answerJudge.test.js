import { describe, it, expect } from 'vitest';
import { judgeAnswer } from '../utils/answerJudge.js';

describe('judgeAnswer', () => {
  it('空欄の場合は empty を返す', () => {
    expect(judgeAnswer('', ['こうせん'])).toEqual({
      status: 'empty',
      message: '答えを入力してください。',
    });
    expect(judgeAnswer('   　 ', ['こうせん'])).toEqual({
      status: 'empty',
      message: '答えを入力してください。',
    });
  });

  it('別解や表記ゆれ（カタカナ・全角・括弧・読点）で正解となる', () => {
    expect(judgeAnswer('コウセン', ['こうせん', 'kosen', '高専']).status).toBe('correct');
    expect(judgeAnswer('ＫＯＳＥＮ', ['こうせん', 'kosen', '高専']).status).toBe('correct');
    expect(judgeAnswer('（８、９）', ['8,9']).status).toBe('correct');
    expect(judgeAnswer('8, 9', ['8,9']).status).toBe('correct');
  });

  it('一致しない場合は wrong を返す', () => {
    expect(judgeAnswer('ちがう', ['こうせん'])).toEqual({
      status: 'wrong',
      message: 'もう一度考えてみよう。',
    });
  });
});
