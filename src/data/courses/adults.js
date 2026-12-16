export default {
  id: 'adults',
  label: '一般の方向け',
  shortLabel: '一般',
  stars: '★★☆',
  target: '一般来場者・保護者',
  summary: 'robots.txt・行列計算・URLパラメータ',
  stages: [
    {
      id: 'A-1',
      path: '/adults',
      type: 'url-explore',
      title: '検索ロボットに隠された資料室を探せ',
      lead: [
        'このサイトには、検索エンジンのロボットに見られたくない資料室が隠されているらしい。',
        'ロボットが最初に見にいく「注意書きファイル」は、サイトのいちばん上の階層に置くルールになっている。',
      ],
      hint: 'ロボット向けの注意書きのファイル名は robots.txt です。アドレスバーに /robots.txt と入力して開いてみよう。',
      sourceHtml: `<div class="eyebrow">一般の方向け 1 / 3</div>
<h1>検索ロボットに隠された資料室を探せ</h1>
<p>注意書きはサイトのいちばん上の階層に置くルールになっている。</p>`,
      spec: {
        ans: '/robots.txt を確認し /adults/archive-7f3a/ へ移動',
        learn: 'robots.txt の役割（秘密を隠す仕組みではない）。',
        note: '/admin/ はダミーの404ページ。',
      },
      config: {},
    },
    {
      id: 'A-2',
      path: '/adults/archive-7f3a',
      type: 'text-input',
      title: '資料室の暗証番号（行列とベクトルの積）',
      lead: [
        '資料室の扉を開くには、次の2×2行列と2×1列ベクトルの積を計算し、上から順に2つの成分をカンマ区切りで入力する必要がある。',
      ],
      blocks: [
        {
          kind: 'matrix-product',
          matrix: [
            [2, 1],
            [1, 3],
          ],
          vector: [3, 2],
          result: ['?', '?'],
        },
      ],
      hint: '上の行は 2×3 + 1×2、下の行は 1×3 + 3×2 を計算して、上から順に「数字,数字」の形で答えよう。',
      sourceHtml: `<div class="eyebrow">一般の方向け 2 / 3</div>
<h1>資料室の暗証番号（行列とベクトルの積）</h1>
<pre>[2 1]   [3]   [?]
[1 3] * [2] = [?]</pre>`,
      spec: {
        ans: '8,9（(8, 9) や 8、9 も可）',
        learn: '2×2 行列と2次元ベクトルの積。',
        note: '正規化により括弧・全角・空白・読点ゆれを吸収する。',
      },
      config: {
        answers: ['8,9'],
        nextPath: '/adults/7682cce6?admin=false',
        placeholder: '例：8,9',
        ariaLabel: '行列とベクトルの積',
        buttonLabel: '回答する',
        explanation: '第1成分は 2×3+1×2=8、第2成分は 1×3+3×2=9 より (8, 9) です。',
      },
    },
    {
      id: 'A-3',
      path: '/adults/7682cce6',
      type: 'query-gate',
      title: '最終関門：管理者しか通れない',
      lead: ['門番はあなたが管理者かどうかを、ある場所の値だけで判断しているようだ。'],
      hint: 'アドレスバーの末尾にある ?admin=false に注目してみよう。',
      sourceHtml: `<div class="eyebrow">一般の方向け 3 / 3</div>
<h1>最終関門：管理者しか通れない</h1>
<p>門番は URL パラメータの admin を見ているようだ。</p>`,
      spec: {
        ans: 'アドレスバーの ?admin=false を ?admin=true に書き換える',
        learn: 'URLパラメータ（クエリ文字列）で権限判定を行う危険性。',
        note: 'admin パラメータは演出専用。重複指定なしの厳密な true のみ開門。',
      },
      config: {
        paramName: 'admin',
        expectedValue: 'true',
        openTitle: '開門',
        closedTitle: '閉門',
        openMessage: '管理者として認識された。',
        closedMessage: '一般ユーザーは通行できません。',
        openNote:
          '…この門番、URLに書かれた文字を信じすぎでは？ 本物のWebサービスでは絶対にサーバー側で権限を確認しよう。',
        buttonLabel: '門をくぐる（ゴールへ）',
        nextPath: '/goal',
      },
    },
  ],
  auxPages: [],
};
