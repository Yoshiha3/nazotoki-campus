export default {
  id: 'students',
  label: '近大高専生向け',
  shortLabel: '近大高専生',
  stars: '★★★',
  target: '近大高専生',
  summary: 'C言語の修正・Javaの読解・微分',
  stages: [
    {
      id: 'S-1',
      path: '/students',
      type: 'code-match',
      title: '1〜10の和を求めるCプログラムを修正せよ',
      lead: [
        '1から10までの合計（55）を出力したいのに、このCプログラムには1か所バグがある。',
        'コードを修正して「実行」を押そう。',
      ],
      hint: 'for文の終了条件 i < 10 だと、i が 9 までしか足されません（off-by-one エラー）。10 も含めるには？',
      sourceHtml: `<pre><code>int sum = 0;
for (int i = 1; i &lt; 10; i++) {
    sum += i;
}
printf("%d\\n", sum);</code></pre>`,
      spec: {
        ans: 'i < 10 を i <= 10（または i < 11 等）に修正して実行',
        learn: 'off-by-one エラー（ループ境界条件の誤り）。',
        note: 'コードは実行せず、文字列パターン判定で安全に評価する。',
      },
      config: {
        initialCode: `#include <stdio.h>

int main(void) {
    int sum = 0;
    for (int i = 1; i < 10; i++) {
        sum += i;
    }
    printf("%d\\n", sum);
    return 0;
}`,
        requiredPatterns: [
          /int\s+sum\s*=\s*0\s*;/,
          /for\s*\(\s*int\s+i\s*=\s*1\s*;[^;]+;\s*(?:i\+\+|\+\+i|i\s*\+=\s*1|i\s*=\s*i\s*\+\s*1)\s*\)/,
          /(?:sum\s*\+=\s*i|sum\s*=\s*sum\s*\+\s*i)\s*;/,
          /printf\s*\(\s*"%d(?:\\n)?"\s*,\s*sum\s*\)\s*;/,
        ],
        extractPattern: /for\s*\(\s*int\s+i\s*=\s*1\s*;\s*([^;]+?)\s*;/,
        acceptedPatterns: ['i<=10', 'i<11', '10>=i', '11>i', 'i!=11', '11!=i'],
        unmodifiedCases: [
          {
            pattern: 'i<10',
            output: '45',
            message: '出力は 45 でした（1〜9 の合計になっています）。10 も含まれるように条件を直そう。',
          },
          {
            pattern: 'i<=9',
            output: '45',
            message: '出力は 45 でした（1〜9 の合計になっています）。10 も含まれるように条件を直そう。',
          },
        ],
        syntaxErrorMessage: 'コンパイルエラー：元の構造（sum の初期化・for文・加算・printf）を保ったまま条件式を直そう。',
        defaultFailMessage: '期待する出力（55）になりませんでした。for文の継続条件を見直してみよう。',
        successOutput: '55',
        successMessage: '出力 55 を確認！',
        explanation: 'i <= 10（または i < 11）とすることで 1〜10 の和 55 が計算されます。',
        nextPath: '/students/74cea4e1',
      },
    },
    {
      id: 'S-2',
      path: '/students/74cea4e1',
      type: 'text-input',
      title: 'Javaの文字列比較の結果を答えよ',
      lead: ['次のJavaプログラムを実行したとき、出力される結果（true または false）を答えよ。'],
      blocks: [
        {
          kind: 'code',
          label: 'Java',
          content: `String a = new String("ktc");\nString b = new String("ktc");\nSystem.out.println(a == b);`,
        },
      ],
      hint: 'new String(...) は毎回新しいオブジェクトを作ります。Java で == は中身ではなく「参照（同じオブジェクトか）」を比較します。',
      sourceHtml: `<pre><code>String a = new String("ktc");
String b = new String("ktc");
System.out.println(a == b);</code></pre>`,
      spec: {
        ans: 'false',
        learn: 'Java における参照比較（==）と内容比較（equals）の違い。',
        note: '文字列の中身を比較するときは a.equals(b) を使う。',
      },
      config: {
        answers: ['false'],
        nextPath: '/students/692f280e',
        placeholder: 'true または false',
        ariaLabel: '実行結果',
        buttonLabel: '回答する',
        explanation: 'new String で別々のインスタンスが作られるため == は false。内容比較には equals() を使います。',
      },
    },
    {
      id: 'S-3',
      path: '/students/692f280e',
      type: 'url-explore',
      title: '微分の値が示す部屋へ移動せよ',
      lead: [
        '次の関数の導関数 f′(x) を求め、f′(4) の値を計算しよう。',
        '答えを N として、アドレスバーで /students/room-N/ を開くとゴールへの扉が現れる。',
      ],
      blocks: [
        {
          kind: 'callout',
          text: 'f(x) = x³ − 3x²　のとき、f′(4) = ?',
        },
      ],
      hint: 'f′(x) = 3x² − 6x です。x = 4 を代入して計算した数を /students/room-数字/ に入れて移動しよう。',
      sourceHtml: `<div class="eyebrow">近大高専生向け 3 / 3</div>
<h1>微分の値が示す部屋へ移動せよ</h1>
<p>f(x) = x^3 - 3x^2 の f'(4) を求め、/students/room-N/ へ移動せよ。</p>`,
      spec: {
        ans: 'f′(4) = 24 → /students/room-24/ を開く',
        learn: '多項式の微分と値の代入。',
        note: '/students/room-24/ に到達後、ボタンから /goal/ へ進む。',
      },
      config: {},
    },
  ],
  auxPages: [
    {
      id: 'S-3g',
      path: '/students/room-24',
      type: 'url-explore',
      stageNumberLabel: '近大高専生向け 3 / 3（到達）',
      title: '部屋 24 へ到達した！',
      lead: [
        'f′(x) = 3x² − 6x より、f′(4) = 3×16 − 6×4 = 48 − 24 = 24。見事正解だ！',
        '下のボタンからゴールへ進もう。',
      ],
      hint: '「ゴールへ進む」ボタンを押してクリアしよう。',
      sourceHtml: `<div class="eyebrow">近大高専生向け 3 / 3</div>
<h1>部屋 24 へ到達した！</h1>`,
      spec: {
        ans: '「ゴールへ進む」を押す',
        learn: '微分計算の確認とゴール遷移。',
        note: '補助ページ。',
      },
      config: {
        actionButton: {
          label: 'ゴールへ進む',
          nextPath: '/goal',
        },
      },
    },
  ],
};
