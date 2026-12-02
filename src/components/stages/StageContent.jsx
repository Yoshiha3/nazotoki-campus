import { useEffect } from 'react';
import AnswerForm from '../AnswerForm.jsx';
import FileExplorer from './FileExplorer.jsx';
import VaultEditor from './VaultEditor.jsx';
import { B64_ENCODED, KTC_URL, ROUTES } from '../../data/pages.js';
import { ROUTE_NAMES } from '../../utils/router.js';

function ForgeLogEmitter() {
  useEffect(() => {
    console.log('%c[forge] debug: key = 0x4B 0x54 0x43', 'color:#e9b52b;font-weight:bold');
  }, []);
  return null;
}

export default function StageContent({
  path,
  query,
  route,
  elapsedText,
  hints,
  onStartRoute,
  onNavigate,
}) {
  switch (path) {
    case '/':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            ninja-net.ktc / 入口
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            迷子の巻物を追って、本物の学校サイトへ
          </h2>
          <p className="mb-3 max-w-[62ch]">
            このネットのどこかに、近大高専の公式サイトへ続く抜け道がある。アドレスを書き換え、ソースを覗き、ファイルをいじって先へ進もう。挑戦するルートを選んでください。
          </p>
          <div className="mt-4.5 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3">
            {ROUTES.map((item) => (
              <button
                key={item.id}
                type="button"
                data-route={item.id}
                className="card cursor-pointer rounded-lg border border-[#d5dae6] bg-white p-4 text-left text-base-content transition-colors hover:border-base-content focus-visible:border-base-content focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9b52b]"
                onClick={() => onStartRoute(item.id)}
              >
                <span className="font-display text-xl">{item.label}</span>
                <span className="tracking-widest text-[#c69112]">{item.stars}</span>
                <span className="text-xs text-[#66708c]">{item.who}</span>
                <span className="mt-1 text-sm">{item.summary}</span>
              </button>
            ))}
          </div>
        </>
      );

    case '/kids/start':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            初級 1 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            巻物に ひみつの ことばが かくれている
          </h2>
          <p className="mb-3 max-w-[62ch]">
            なにも かいてない ように みえる ところを、マウスで ぎゅーっと なぞって みよう。
          </p>
          <div className="mt-3 rounded-lg border border-[#e1e4ec] bg-white p-5 leading-[2.4]">
            いがの くにの にんじゃは、もじを みえなく する じゅつを つかった。
            <br />
            <span className="hidden-ink">あいことば は 「にんじゃ」 だ。</span>
            <br />
            みつけたら したに いれてね。
          </div>
          <AnswerForm
            answers={['にんじゃ', 'ninja']}
            nextPath="/kids/room1"
            placeholder="あいことば"
            ariaLabel="あいことば"
            buttonLabel="ひらく"
            onNavigate={onNavigate}
          />
        </>
      );

    case '/kids/room1':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            初級 2 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            ここは「へや1」。たからは もっと おくに ある…
          </h2>
          <p className="mb-3 max-w-[62ch]">
            ドアには「3」と ほられている。でも この へやに ドアは ないみたい。
          </p>
          <p className="mb-3 max-w-[62ch]">
            うえの <b>アドレス</b>（https://… と かいてある ところ）を よく みてごらん。
          </p>
        </>
      );

    case '/kids/room2':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            初級 2 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            おしい！ ここは へや2
          </h2>
          <p className="mb-3 max-w-[62ch]">
            アドレスの かえかたは あってるよ。ドアに ほられていた すうじは なんだっけ？
          </p>
        </>
      );

    case '/kids/room3':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            初級 3 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            たからばこが あった！ でも かぎが かかってる
          </h2>
          <p className="mb-3 max-w-[62ch]">
            パソコンの ファイルは、なまえの さいご（<b>.</b> の あと）で しゅるいが きまるんだ。
            <br />
            「.txt」は よめる ぶんしょう。「.lock」は…？
          </p>
          <FileExplorer onNavigate={onNavigate} />
        </>
      );

    case '/mid/start':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            中級 1 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            パスワードを入力せよ
          </h2>
          <p className="mb-3 max-w-[62ch]">
            答えはこの画面のどこにも<b>表示</b>されていない。ただし、ページの作者はメモを消し忘れたらしい。
          </p>
          <AnswerForm
            answers={['10']}
            nextPath="/mid/lab"
            placeholder="パスワード（数字）"
            ariaLabel="パスワード"
            buttonLabel="送信"
            inputMode="numeric"
            explain="1010(2) = 8+2 = 10"
            onNavigate={onNavigate}
          />
        </>
      );

    case '/mid/lab':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            中級 2 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            この研究室は、ロボットに見られたくない部屋を隠している
          </h2>
          <p className="mb-3 max-w-[62ch]">
            検索エンジンのロボットは、サイトに来るとまず「ロボット向けの注意書き」を読む。その注意書きには、立ち入り禁止の場所が書いてあるはずだ。
          </p>
          <p className="mb-3 max-w-[62ch]">
            注意書きはサイトのいちばん上の階層に置くルールになっている。
          </p>
        </>
      );

    case '/robots.txt':
      return (
        <pre className="m-0 font-mono text-[13px] break-all whitespace-pre-wrap text-[#2a3350]">
          {`User-agent: *
Disallow: /mid/vault-7f3a
Disallow: /admin/

# ロボットは入っちゃだめ。人間なら…？`}
        </pre>
      );

    case '/mid/vault-7f3a':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            中級 3 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            金庫の制御プログラムを見つけた
          </h2>
          <p className="mb-3 max-w-[62ch]">
            このプログラムは先生しか金庫を開けられないようになっている。プログラムを書き換えて「実行」しよう。
          </p>
          <VaultEditor onNavigate={onNavigate} />
        </>
      );

    case '/high/start':
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            上級 1 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            次の場所は暗号で記されている
          </h2>
          <p className="mb-3 max-w-[62ch]">
            アルファベット大小・数字・<span className="font-mono text-[13px]">+ /</span> の64種類で書かれ、末尾に{' '}
            <span className="font-mono text-[13px]">=</span> が付くことがある形式だ。解読して、その場所へ行け。
          </p>
          <div
            data-testid="b64-blob"
            className="mt-1.5 mb-1 inline-block rounded-md bg-[#eef1f8] px-4 py-3 font-mono text-lg break-all"
          >
            {B64_ENCODED}
          </div>
        </>
      );

    case '/high/forge':
      return (
        <>
          <ForgeLogEmitter />
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            上級 2 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            鍛冶場の鍵は、ログに出力された
          </h2>
          <p className="mb-3 max-w-[62ch]">
            ここの職人は画面には何も表示しない。開発者だけが見る場所に、デバッグ用の記録を残す癖がある。
          </p>
          <AnswerForm
            answers={['ktc']}
            nextPath="/high/gate?admin=false"
            placeholder="鍵（英大文字3文字）"
            ariaLabel="鍵"
            buttonLabel="鍛える"
            explain="0x4B 0x54 0x43 = K T C"
            onNavigate={onNavigate}
          />
        </>
      );

    case '/high/gate': {
      const adminValue = query.get('admin');
      const isOpen = adminValue === 'true';
      return (
        <>
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            上級 3 / 3
          </div>
          <h2 className="mb-1.5 font-display text-[clamp(22px,4vw,30px)] leading-snug font-normal text-balance">
            最終関門：管理者しか通れない
          </h2>
          <p className="mb-3 max-w-[62ch]">門番はあなたの権限をどこで判断しているのだろう。</p>
          <div
            className={`mt-3 flex max-w-[560px] items-center gap-3.5 rounded-lg border p-4 ${
              isOpen
                ? 'border-[#b5dcc5] bg-[#e6f4ec]'
                : 'border-[#efc3b8] bg-[#fbeae6]'
            }`}
          >
            <span className="font-display text-[22px]">{isOpen ? '開門' : '閉門'}</span>
            <span>
              現在の権限：<b className="font-mono text-[13px]">admin={adminValue ?? '（なし）'}</b>
              <br />
              {isOpen ? '管理者として認識された。' : '一般ユーザーは通行できません。'}
            </span>
          </div>
          {isOpen && (
            <>
              <p className="mt-3.5 mb-3 max-w-[62ch]">
                …この門番、URLに書かれたことを信じすぎでは？ 本物のサーバーでは絶対にやってはいけない設計だ。
              </p>
              <button
                type="button"
                className="btn btn-accent h-auto min-h-0 rounded-md px-4 py-2 text-[15px] font-bold"
                onClick={() => onNavigate('/goal')}
              >
                門をくぐる
              </button>
            </>
          )}
        </>
      );
    }

    case '/goal':
      return (
        <div className="py-5 text-center">
          <div className="mb-1.5 text-[11px] uppercase tracking-[0.14em] text-[#66708c]">
            巻物の最後のページ
          </div>
          <h2 className="font-display text-[clamp(34px,8vw,56px)] leading-[1.1] font-normal text-base-content">
            ぬけ道を見つけた！
          </h2>
          <div className="my-4.5 flex flex-wrap justify-center gap-2.5 tabular-nums">
            <span className="badge h-auto rounded-full border-[#d5dae6] bg-white px-3 py-1 text-xs text-base-content">
              ルート <b className="ml-1 text-[#9c6f00]">{ROUTE_NAMES[route] ?? '-'}</b>
            </span>
            <span className="badge h-auto rounded-full border-[#d5dae6] bg-white px-3 py-1 text-xs text-base-content">
              タイム <b className="ml-1 text-[#9c6f00]">{elapsedText}</b>
            </span>
            <span className="badge h-auto rounded-full border-[#d5dae6] bg-white px-3 py-1 text-xs text-base-content">
              ヒント <b className="ml-1 text-[#9c6f00]">{hints}</b> 回
            </span>
          </div>
          <p className="mx-auto mb-1.5 max-w-[62ch]">
            巻物には、ほんものの学校のアドレスが書かれていた。
          </p>
          <a
            className="btn btn-accent mt-2 h-auto min-h-0 rounded-lg px-5.5 py-3 text-[15px] font-bold no-underline"
            href={KTC_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            近大高専のサイトへ →
          </a>
          <p className="mx-auto mt-4.5 mb-0">
            <button
              type="button"
              className="link text-[#2b4fa8]"
              onClick={() => onNavigate('/')}
            >
              別のルートに挑戦する
            </button>
          </p>
        </div>
      );

    default:
      return (
        <div className="font-mono">
          <div className="font-display text-[64px] leading-none text-[#c9cedb]">404</div>
          <p className="mt-2 mb-3">
            Not Found: <b>{path}</b> は存在しません。
          </p>
          <p className="font-sans">
            道をまちがえたみたい。← で戻るか、アドレスを見直そう。
          </p>
        </div>
      );
  }
}
