export default {
  id: 'kids',
  label: '小学生向け',
  shortLabel: '小学生',
  stars: '★☆☆',
  target: '小学生',
  summary: '文字のドラッグ選択・URL変更・ファイル拡張子',
  stages: [
    {
      id: 'K-1',
      path: '/kids',
      type: 'text-input',
      title: 'まきものに ひみつの ことばが かくれている',
      lead: ['なにも かいてない ように みえる ところを、マウスで ぎゅーっと なぞって みよう。'],
      blocks: [
        {
          kind: 'hidden-ink',
          before: 'いがの くにの まきものには、みえない もじが かかれている。',
          secret: 'あいことば は 「こうせん」 だ。',
          after: 'みつけたら したの わくに いれてね。',
        },
      ],
      hint: 'もじの いろが はいけいと おなじ 白に なっているよ。マウスで ドラッグして えらぶと みえる！',
      sourceHtml: `<div class="scroll">
  いがの くにの まきものには、みえない もじが かかれている。
  <span style="color:#fbfbf7">あいことば は 「こうせん」 だ。</span>
</div>`,
      spec: {
        ans: 'こうせん（コウセン / kosen / 高専 可）',
        learn: '背景色と文字色が同じだと見えない＝見た目と中身は別。',
        note: '展示時はマウス付きPCでのドラッグ選択を推奨。',
      },
      config: {
        answers: ['こうせん', 'コウセン', 'kosen', '高専'],
        nextPath: '/kids/room1',
        placeholder: 'あいことば',
        ariaLabel: 'あいことば',
        buttonLabel: '回答する',
        explanation: 'はいけいと おなじ いろの もじは、えらぶと うきでてくるよ！',
      },
    },
    {
      id: 'K-2',
      path: '/kids/room1',
      type: 'url-explore',
      title: 'ここは「へや1」。たからは もっと おくに ある…',
      lead: [
        'ドアには「3」と ほられている。でも この へやに ドアは ないみたい。',
        'うえの アドレス（https://… と かいてある ところ）の さいごを よく みてごらん。',
      ],
      hint: 'アドレスバーの さいごの「room1」を「room3」に かきかえて Enterキーを おそう！',
      sourceHtml: `<div class="eyebrow">小学生向け 2 / 3</div>
<h1>ここは「へや1」。たからは もっと おくに ある…</h1>
<p>ドアには「3」と ほられている。</p>`,
      spec: {
        ans: 'アドレスバーで /kids/room3/ を開く',
        learn: 'URLは文字列で、自分で書き換えて移動できる。',
        note: '/kids/room2/ は「おしい」補助ページ。',
      },
      config: {},
    },
    {
      id: 'K-3',
      path: '/kids/room3',
      type: 'file-rename',
      title: 'たからばこが あった！ でも かぎが かかってる',
      lead: [
        'パソコンの ファイルは、なまえの さいご（. の あと）で しゅるいが きまるんだ。',
        '「.txt」は よめる ぶんしょう。「.lock」は かぎが かかっているみたい…？',
      ],
      hint: '「たからばこ.lock」の なまえを「たからばこ.txt」に かえて「なまえをかえる」を おし、そのあと「ひらく」を おそう。',
      sourceHtml: `<div class="eyebrow">小学生向け 3 / 3</div>
<h1>たからばこが あった！ でも かぎが かかってる</h1>
<p>「たからばこ.lock」を .txt に かえて ひらいてみよう。</p>`,
      spec: {
        ans: 'たからばこ.lock → たからばこ.txt に変更して開く',
        learn: 'ファイル拡張子でファイルの種類が決まること。',
        note: '実ファイルは変更せず画面状態のみで再現。',
      },
      config: {
        unlockExtension: 'txt',
        nextPath: '/goal',
        openButtonLabel: 'まきものを ひらく（ゴールへ）',
        files: [
          {
            id: 'diary',
            name: 'えにっき.txt',
            body: 'きょうは がっこうを たんけん した。たからばこには かぎを かけておいたよ。なまえの さいごを かえれば あくけどね。',
            isKey: false,
          },
          {
            id: 'treasure',
            name: 'たからばこ.lock',
            body: 'たからばこの なかには まきものが 1まい！「ゴールへの みちは ここ」',
            isKey: true,
          },
          {
            id: 'cat',
            name: 'ねこ.png',
            body: '（ねこの しゃしん。かわいい）',
            isKey: false,
          },
        ],
      },
    },
  ],
  auxPages: [
    {
      id: 'K-2b',
      path: '/kids/room2',
      type: 'url-explore',
      stageNumberLabel: '小学生向け 2 / 3（とちゅう）',
      title: 'おしい！ ここは へや2',
      lead: [
        'アドレスの かえかたは あってるよ！ でも ドアに ほられていた すうじは なんだっけ？',
        'アドレスバーの「room2」を かきかえるか、←（戻る）ボタンで「へや1」へ もどって みてみよう。',
      ],
      hint: 'ドアに ほられていた すうじは「3」。アドレスを /kids/room3/ に してみよう！',
      sourceHtml: `<div class="eyebrow">小学生向け 2 / 3</div>
<h1>おしい！ ここは へや2</h1>
<p>ドアの すうじを おもいだそう。</p>`,
      spec: {
        ans: '/kids/room3/ へ移動',
        learn: '試行錯誤を肯定する補助ページ。',
        note: '戻るボタンまたはアドレスバー編集で移動できる。',
      },
      config: {},
    },
  ],
};
