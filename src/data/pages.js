export const B64_TARGET = '/high/forge';
export const B64_ENCODED = 'L2hpZ2gvZm9yZ2U=';
export const KTC_URL = 'https://www.ktc.ac.jp/';

export const ROUTES = [
  {
    id: 'kids',
    label: '初級',
    stars: '★☆☆',
    who: '小学生〜 ／ 約5分',
    summary: 'かくし文字・アドレスの数字・ファイルの名前',
  },
  {
    id: 'mid',
    label: '中級',
    stars: '★★☆',
    who: '中学生〜 ／ 約8分',
    summary: 'ソース表示・2進数・robots.txt・コード書き換え',
  },
  {
    id: 'high',
    label: '上級',
    stars: '★★★',
    who: '高校生〜 ／ 約10分',
    summary: 'Base64・16進数とASCII・コンソール・クエリ改ざん',
  },
];

export const INITIAL_KIDS_FILES = [
  {
    id: 'diary',
    name: 'えにっき.txt',
    body: 'きょうは にんじゃの しゅぎょうを した。たからばこには かぎを かけておいた。なまえの さいごを かえれば あくけどね。',
    isKey: false,
    unlocked: false,
  },
  {
    id: 'treasure',
    name: 'たからばこ.lock',
    body: 'たからばこの なかには まきものが 1まい。「ゴールへの みちは ここ」',
    isKey: true,
    unlocked: false,
  },
  {
    id: 'cat',
    name: 'ねこ.png',
    body: '（ねこの しゃしん。かわいい）',
    isKey: false,
    unlocked: false,
  },
];

export const PAGES = {
  '/': {
    title: '入口',
    hint: '好きなルートを選んでね。どのルートもゴールは同じです。',
    src: `<div class="eyebrow">ninja-net.ktc / 入口</div>
<h1>迷子の巻物を追って、本物の学校サイトへ</h1>
<p>このネットのどこかに、近大高専の公式サイトへ続く抜け道がある。</p>`,
    spec: {
      id: 'TOP',
      lv: '-',
      ans: '-',
      learn: 'ゲーム全体の導線。ルート選択でタイマー開始。',
      note: '展示時は「初級→中級→上級」の掲示で来場者の年齢に合わせて誘導する。',
    },
  },
  '/kids/start': {
    title: 'かくれた巻物',
    hint: 'もじの いろが はいけいと おなじ 白に なっているよ。マウスで ドラッグして えらぶと みえる！',
    src: `<div class="scroll">
  いがの くにの にんじゃは…
  <span style="color:#fbfbf7">あいことば は 「にんじゃ」 だ。</span>
</div>`,
    spec: {
      id: 'K-1',
      lv: '小学生',
      ans: 'にんじゃ（ニンジャ/ninja可）',
      learn: '文字色と背景色が同じだと見えない＝見た目と中身は別。',
      note: 'タッチ端末では長押し選択。展示PCはマウス推奨。',
    },
  },
  '/kids/room1': {
    title: 'へや 1',
    hint: 'アドレスの さいごの「room1」の 1 を、ドアに ほられた すうじに かえて エンターキー！',
    src: `<div class="eyebrow">初級 2 / 3</div>
<h1>ここは「へや1」。たからは もっと おくに ある…</h1>
<p>ドアには「3」と ほられている。でも この へやに ドアは ないみたい。</p>`,
    spec: {
      id: 'K-2',
      lv: '小学生',
      ans: '/kids/room3 に移動',
      learn: 'URLはただの文字列で、自分で書き換えて移動できる。',
      note: 'room2 は「おしい」ページ。数字以外を入れると404で遊べる。',
    },
  },
  '/kids/room2': {
    title: 'へや 2',
    hint: 'ドアの すうじは 3。',
    src: `<div class="eyebrow">初級 2 / 3</div>
<h1>おしい！ ここは へや2</h1>
<p>アドレスの かえかたは あってるよ。ドアに ほられていた すうじは なんだっけ？</p>`,
    spec: {
      id: 'K-2b',
      lv: '小学生',
      ans: '-',
      learn: '試行錯誤を肯定する中間ページ。',
      note: '',
    },
  },
  '/kids/room3': {
    title: 'たからの へや',
    hint: '「たからばこ.lock」の なまえを「たからばこ.txt」に かえて「なまえをかえる」を おそう。',
    src: `<div class="eyebrow">初級 3 / 3</div>
<h1>たからばこが あった！ でも かぎが かかってる</h1>
<p>「.txt」は よめる ぶんしょう。「.lock」は…？</p>`,
    spec: {
      id: 'K-3',
      lv: '小学生',
      ans: 'たからばこ.lock → たからばこ.txt にリネーム',
      learn: '拡張子でファイルの種類が決まる。',
      note: 'えにっき.txt は開けるお手本。実機ではフォルダ画面風UIにすると雰囲気が出る。',
    },
  },
  '/mid/start': {
    title: '管理人の部屋',
    hint: '「ソースを表示」タブを見よう。2進数は右から 1, 2, 4, 8 の位。',
    src: `<div class="eyebrow">中級 1 / 3</div>
<h1>パスワードを入力せよ</h1>
<!-- TODO 本番前に消す: パスワードは 2進数の 1010 を10進数に直した数 -->
<form class="answer">
  <input placeholder="パスワード（数字）">
  <button>送信</button>
</form>`,
    spec: {
      id: 'M-1',
      lv: '中学生',
      ans: '10',
      learn: 'HTMLソースとコメント、2進数→10進数。',
      note: '実機ではCtrl+Uでも見られるよう本物のHTMLコメントに仕込む。',
    },
  },
  '/mid/lab': {
    title: '研究室',
    hint: 'ロボット向けの注意書きのファイル名は robots.txt。アドレスを /robots.txt にしてみよう。',
    src: `<div class="eyebrow">中級 2 / 3</div>
<h1>この研究室は、ロボットに見られたくない部屋を隠している</h1>
<p>注意書きはサイトのいちばん上の階層に置くルールになっている。</p>`,
    spec: {
      id: 'M-2',
      lv: '中学生',
      ans: '/robots.txt → /mid/vault-7f3a',
      learn: 'robots.txt の役割。「隠す」ための仕組みではない（むしろ場所がバレる）。',
      note: '解説パネルでセキュリティ上の注意を一言添えると教育的。',
    },
  },
  '/robots.txt': {
    title: 'robots.txt',
    hint: 'Disallow に書いてあるパスへ行ってみよう。',
    src: `User-agent: *
Disallow: /mid/vault-7f3a
Disallow: /admin/

# ロボットは入っちゃだめ。人間なら…？`,
    spec: {
      id: 'M-2r',
      lv: '中学生',
      ans: '-',
      learn: 'テキストファイルもURLで直接開ける。',
      note: '/admin/ はダミー（404 で「ハズレ」演出）。',
    },
  },
  '/mid/vault-7f3a': {
    title: '金庫',
    hint: 'isTeacher（先生かどうか）が false（ちがう）になっている。true にすると…？',
    src: `<div class="eyebrow">中級 3 / 3</div>
<h1>金庫の制御プログラムを見つけた</h1>
<textarea id="code">const isTeacher = false; ...</textarea>`,
    spec: {
      id: 'M-3',
      lv: '中学生',
      ans: 'isTeacher を true にする（if(true) 等も可）',
      learn: '変数・真偽値・if文。クライアント側の判定は書き換えられる。',
      note: '本番は eval せず、許可パターン照合 or 簡易インタプリタで判定。',
    },
  },
  '/high/start': {
    title: '暗号文',
    hint: 'Base64 でエンコードされている。デコードするとパス（/で始まる文字列）になるので、アドレスバーに入れよう。',
    src: `<div class="eyebrow">上級 1 / 3</div>
<h1>次の場所は暗号で記されている</h1>
<div class="blob">${B64_ENCODED}</div>`,
    spec: {
      id: 'H-1',
      lv: '高校生',
      ans: `Base64 → ${B64_TARGET}`,
      learn: 'Base64はエンコードであって暗号化ではない。',
      note: '会場PCでは CyberChef 等をブックマークしておくと親切。電卓禁止にするなら変換表を掲示。',
    },
  },
  '/high/forge': {
    title: '鍛冶場',
    hint: '「コンソール」タブに16進数がある。ASCIIコード表で 0x4B, 0x54, 0x43 を文字にしよう（0x41 が A）。',
    src: `<div class="eyebrow">上級 2 / 3</div>
<h1>鍛冶場の鍵は、ログに出力された</h1>
<p>開発者だけが見る場所に、デバッグ用の記録を残す癖がある。</p>`,
    console: [
      ['log', '[forge] boot ok'],
      ['warn', '[forge] debug: key = 0x4B 0x54 0x43'],
      ['log', '[forge] waiting for key...'],
    ],
    spec: {
      id: 'H-2',
      lv: '高校生',
      ans: 'KTC',
      learn: '開発者ツールのコンソール、16進数とASCII。',
      note: '本物のブラウザのDevTools(F12)にも同じログを出している。',
    },
  },
  '/high/gate': {
    title: '最終関門',
    hint: 'アドレスの末尾 ?admin=false を見よう。',
    src: `<div class="eyebrow">上級 3 / 3</div>
<h1>最終関門：管理者しか通れない</h1>
<p>門番はあなたの権限をどこで判断しているのだろう。</p>`,
    spec: {
      id: 'H-3',
      lv: '高校生',
      ans: '?admin=true に書き換え',
      learn: 'クエリパラメータ。権限をクライアントに持たせる脆弱性。',
      note: 'クリア後の解説で「パラメータ改ざん」を紹介。',
    },
  },
  '/goal': {
    title: 'ゴール',
    hint: 'クリアおめでとう！',
    src: `<div class="clear">
  <h1>ぬけ道を見つけた！</h1>
  <a href="${KTC_URL}">近大高専のサイトへ →</a>
</div>`,
    spec: {
      id: 'GOAL',
      lv: '-',
      ans: '-',
      learn: '現実の近大高専サイトへ遷移＝クリア演出。',
      note: 'ランキング掲示用にタイム・ヒント数を表示。来場者アンケートQRもここに置ける。',
    },
  },
};

export function getNotFoundMeta(path) {
  return {
    title: '404',
    isNotFound: true,
    hint: 'スペルや数字をもう一度確認しよう。',
    src: `<div class="notfound">
  <div class="code404">404</div>
  <p>Not Found: ${path} は存在しません。</p>
</div>`,
    console: [['error', `GET ${path} 404 (Not Found)`]],
    spec: {
      id: '404',
      lv: '-',
      ans: '-',
      learn: '存在しないURL＝404。',
      note: '404ページにも小ネタ（隠しリンク等）を仕込める。',
    },
  };
}

export function getPageMeta(path) {
  return PAGES[path] ?? getNotFoundMeta(path);
}
