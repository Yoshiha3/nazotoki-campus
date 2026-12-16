export default {
  id: 'jhs',
  label: '中学生向け',
  shortLabel: '中学生',
  stars: '★★☆',
  target: '中学生',
  summary: 'HTMLソース確認・CSS編集・Pythonの読解',
  stages: [
    {
      id: 'J-1',
      path: '/jhs',
      type: 'text-input',
      title: '隠されたIDを見つけ出せ',
      lead: [
        'このページのどこかに、次の扉を開くための「ID」が隠されている。',
        '画面の見た目だけではわからないときは、ページの裏側（HTMLソース）をのぞいてみよう。',
      ],
      hint: '擬似ブラウザの「ソースを表示」タブを開いて、緑色のHTMLコメントと <h1> タグの id 属性を探そう。',
      sourceHtml: `<div class="eyebrow">中学生向け 1 / 3</div>
<!-- ヒント：次の見出し(h1)に付いている id 属性の値が合言葉だ -->
<h1 id="ktc2026">隠されたIDを見つけ出せ</h1>
<p>ページの裏側（HTMLソース）をのぞいてみよう。</p>`,
      spec: {
        ans: 'ktc2026',
        learn: 'HTMLコメントとタグの属性（id属性）。',
        note: '「ソースを表示」タブでコメントがハイライト表示される。',
      },
      config: {
        answers: ['ktc2026'],
        nextPath: '/jhs/52351857',
        placeholder: 'id 属性の値',
        ariaLabel: 'id 属性の値',
        buttonLabel: '回答する',
        explanation: '<h1 id="ktc2026"> のように、HTMLタグには画面に見えない属性を持たせられます。',
      },
    },
    {
      id: 'J-2',
      path: '/jhs/52351857',
      type: 'css-edit',
      title: '消された扉をCSSで呼び戻せ',
      lead: [
        '次の部屋へ続く扉が、CSS（スタイルシート）によって画面から隠されてしまったようだ。',
        '下のCSSを書き換えて「適用」を押し、扉を表示させよう。',
      ],
      hint: 'display: none; は要素を非表示にする指定です。block などに書き換えるか、その行を消してみよう。',
      sourceHtml: `<style>
.door {
  display: none;
}
</style>
<button class="door">次の部屋への扉</button>`,
      spec: {
        ans: '.door の display: none を display: block 等に変更（または削除）して扉を押す',
        learn: 'CSS の display プロパティによる表示制御。',
        note: '文字列判定で安全に表示状態を切り替え、プレビュー内の扉ボタンを押して次へ進む。',
      },
      config: {
        initialCss: `.door {\n  display: none;\n}`,
        selector: '.door',
        targetProperty: 'display',
        doorLabel: '次の部屋への扉を開く',
        nextPath: '/jhs/c475c5c7',
        explanation: 'display: none を解除することで、隠れていた要素を再び表示できます。',
      },
    },
    {
      id: 'J-3',
      path: '/jhs/c475c5c7',
      type: 'text-input',
      title: 'Pythonプログラムの出力を答えよ',
      lead: ['次のPythonプログラムを実行したとき、画面に表示される数字を答えよう。'],
      blocks: [
        {
          kind: 'code',
          label: 'Python',
          content: `total = 0\nfor i in range(1, 5):\n    total += i\nprint(total * 2)`,
        },
      ],
      hint: 'Python の range(1, 5) は 1, 2, 3, 4 の4つの数字です（5は含まれません）。その合計を2倍しよう。',
      sourceHtml: `<pre><code>total = 0
for i in range(1, 5):
    total += i
print(total * 2)</code></pre>`,
      spec: {
        ans: '20',
        learn: 'Python の range(start, stop) と for ループの読解。',
        note: 'コード読解問題として提供し、実行環境は組み込まない。',
      },
      config: {
        answers: ['20'],
        nextPath: '/goal',
        placeholder: '出力される数字',
        ariaLabel: '出力される数字',
        buttonLabel: '回答する',
        inputMode: 'numeric',
        explanation: 'range(1, 5) は 1 + 2 + 3 + 4 = 10。その2倍なので 20 が出力されます。',
      },
    },
  ],
  auxPages: [],
};
