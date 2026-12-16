export const SCHOOL_NAME = '近畿大学工業高等専門学校';
export const APP_TITLE = 'ナゾトキ・キャンパス';
export const APP_SUBTITLE = '文化祭特設';
export const KTC_URL = 'https://www.ktc.ac.jp/';

export const ROBOTS_TXT_CONTENT = `User-agent: *
Disallow: /adults/archive-7f3a/
Disallow: /admin/

# ロボットは立ち入り禁止。人間なら…？`;

export const HOME_PAGE = {
  id: 'G-01',
  path: '/',
  title: 'ホーム',
  hint: '挑戦したいコースを選んでね。どのコースもステージ1から計測が始まります。',
  sourceHtml: `<div class="eyebrow">ナゾトキ・キャンパス / ホーム</div>
<h1>謎を解いて、近大高専の公式サイトへたどり着け</h1>
<p>対象別の4つのコースから選んで挑戦できます。</p>`,
  consoleLogs: [],
  spec: {
    target: '全来場者',
    ans: '-',
    learn: 'ゲーム全体の導線。ステージ1到達でタイマー開始。',
    note: '展示時は来場者の年代に合わせて4コースを案内する。',
  },
  intro: {
    eyebrow: 'ナゾトキ・キャンパス / 入口',
    heading: '謎を解いて、本物の学校サイトへたどり着け',
    description:
      'パソコン操作・Web・プログラミング・数学の謎解きを体験して、近大高専の公式サイトへ続く抜け道を見つけよう。挑戦するコースを選んでください。',
    howToPlay: [
      '対象に合ったコースを選ぶと、ステージ1からタイマーがスタートします。',
      '画面内の擬似ブラウザで、アドレスバーの書き換え・ソース表示・ヒント確認ができます。',
      'すべてのステージをクリアするとゴール画面にタイムとヒント回数が表示されます。',
    ],
    notice:
      '本ゲームは文化祭展示用の非公式体験サイトです。プレイ記録はお使いのブラウザのタブ内のみに保存され、個人情報は収集しません。',
    fields: ['PC操作・ファイル拡張子', 'HTML / CSS / Webのしくみ', 'Python / C / Java', '線形代数・微分'],
  },
};

export const GOAL_PAGE = {
  id: 'G-03',
  path: '/goal',
  title: 'ゴール',
  hint: 'クリアおめでとう！公式サイトへのリンクや別コースへの再挑戦ができます。',
  sourceHtml: `<div class="clear">
  <h1>ゴール到達！</h1>
  <a href="${KTC_URL}" target="_blank" rel="noopener noreferrer">近大高専公式サイトへ →</a>
</div>`,
  consoleLogs: [],
  spec: {
    target: '全来場者',
    ans: '-',
    learn: 'クリア記録の表示と近大高専公式サイトへの案内。',
    note: '未計測での直接アクセス時は記録欄を出さない。「別のルートに挑戦する」で記録を消去。',
  },
};

export const ROBOTS_PAGE = {
  id: 'G-05',
  path: '/robots.txt',
  title: 'robots.txt',
  hint: 'Disallow に書かれているパスへ、アドレスバーから移動してみよう。',
  sourceHtml: ROBOTS_TXT_CONTENT,
  consoleLogs: [],
  spec: {
    target: '一般来場者・保護者',
    ans: '/adults/archive-7f3a/ へ移動',
    learn: 'robots.txt の役割と、テキストファイルもURLで直接開けること。',
    note: '/admin/ はダミー（404 になる）。public/robots.txt にも静的ファイルとして配置。',
  },
};

export function createNotFoundPage(path) {
  return {
    id: 'G-04',
    path,
    title: '404 Not Found',
    isNotFound: true,
    hint: 'アドレスのつづりや数字をもう一度確認しよう。「戻る」や「ホームへ」で戻れます。',
    sourceHtml: `<div class="notfound">
  <h1>404 Not Found</h1>
  <p>${path} は見つかりませんでした。</p>
</div>`,
    consoleLogs: [['error', `GET ${path} 404 (Not Found)`]],
    spec: {
      target: '-',
      ans: '-',
      learn: '存在しないURLにアクセスすると 404（Not Found）になる。',
      note: '404 表示時も保存済みのプレイ記録は消去しない。',
    },
  };
}
