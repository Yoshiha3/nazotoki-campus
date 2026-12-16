import { normalizeAnswer } from './format.js';

/**
 * 文字入力解答を判定する（将来ハッシュ照合へ切り替える際もこの関数内で完結させる）。
 */
export function judgeAnswer(input, answers = []) {
  if (!String(input ?? '').trim()) {
    return {
      status: 'empty',
      message: '答えを入力してください。',
    };
  }

  const normalizedInput = normalizeAnswer(input);
  const matched = answers.some((candidate) => normalizeAnswer(candidate) === normalizedInput);

  if (matched) {
    return {
      status: 'correct',
      message: '正解！',
    };
  }

  return {
    status: 'wrong',
    message: 'もう一度考えてみよう。',
  };
}
