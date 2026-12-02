import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, within, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';
import { DOMAIN } from '../utils/router.js';

function navigateByAddressBar(url) {
  const input = screen.getByLabelText('アドレスバー');
  fireEvent.change(input, { target: { value: url } });
  fireEvent.keyDown(input, { key: 'Enter' });
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('App 結合テスト', () => {
  it('初期状態で入口ページと未選択ステータスが表示され、戻る・進むが非活性である', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /電脳忍法帖/ })).toBeInTheDocument();
    expect(screen.getByText('迷子の巻物を追って、本物の学校サイトへ')).toBeInTheDocument();
    expect(screen.getByText('未選択')).toBeInTheDocument();
    expect(screen.getByText('--:--')).toBeInTheDocument();
    expect(screen.getByLabelText('戻る')).toBeDisabled();
    expect(screen.getByLabelText('進む')).toBeDisabled();
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/`);
    expect(screen.queryByLabelText('仕様メモ')).not.toBeInTheDocument();
  });

  it('初級ルート（K-1 → K-2 → K-2b → K-3 → GOAL）を完走できる', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);

    // ルート選択
    await user.click(screen.getByRole('button', { name: /初級/ }));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/kids/start`);
    expect(screen.getByText('巻物に ひみつの ことばが かくれている')).toBeInTheDocument();

    // K-1: 空送信・誤答のエラー確認
    await user.click(screen.getByRole('button', { name: 'ひらく' }));
    expect(screen.getByRole('status')).toHaveTextContent('なにか入力してね。');

    const input = screen.getByLabelText('あいことば');
    await user.type(input, 'さむらい');
    await user.click(screen.getByRole('button', { name: 'ひらく' }));
    expect(screen.getByRole('status')).toHaveTextContent('ちがうみたい。もう一度！');

    // K-1: ソースタブで隠し文字を確認して、カタカナ入力で正解
    await user.click(screen.getByRole('tab', { name: 'ソースを表示' }));
    expect(screen.getByText(/あいことば は 「にんじゃ」 だ。/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'ページ' }));

    await user.type(screen.getByLabelText('あいことば'), 'ニンジャ');
    await user.click(screen.getByRole('button', { name: 'ひらく' }));
    expect(screen.getByRole('status')).toHaveTextContent('正解！');

    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/kids/room1`);

    // K-2: room2 中間ページを確認してから room3 へ移動
    navigateByAddressBar('/kids/room2');
    expect(screen.getByText('おしい！ ここは へや2')).toBeInTheDocument();

    navigateByAddressBar('/kids/room3');
    expect(screen.getByText('たからばこが あった！ でも かぎが かかってる')).toBeInTheDocument();

    // K-3: ファイル操作（ロック中開封エラー・お手本ファイル開封・空名・別拡張子・.txt 変換）
    const openButtons = screen.getAllByRole('button', { name: 'ひらく' });
    const renameButtons = screen.getAllByRole('button', { name: 'なまえをかえる' });
    const treasureInput = screen.getByLabelText('ファイル名 2');

    await user.click(openButtons[0]);
    expect(screen.getByText(/きょうは にんじゃの しゅぎょうを した/)).toBeInTheDocument();

    await user.click(openButtons[1]);
    expect(screen.getByRole('status')).toHaveTextContent('🔒 .lock ファイルは ひらけません');

    await user.clear(treasureInput);
    await user.click(renameButtons[1]);
    expect(screen.getByRole('status')).toHaveTextContent('なまえが からっぽだよ');

    await user.type(treasureInput, 'たからばこ.png');
    await user.click(renameButtons[1]);
    expect(screen.getByRole('status')).toHaveTextContent('「.png」では ひらけないみたい');

    await user.clear(treasureInput);
    await user.type(treasureInput, 'たからばこ.txt');
    await user.click(renameButtons[1]);
    expect(screen.getByRole('status')).toHaveTextContent('かぎが はずれた！');

    await user.click(openButtons[1]);
    await user.click(screen.getByRole('button', { name: 'まきものを ひらく' }));

    // GOAL 検証
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
    expect(screen.getByText('ぬけ道を見つけた！')).toBeInTheDocument();
    const ktcLink = screen.getByRole('link', { name: /近大高専のサイトへ/ });
    expect(ktcLink).toHaveAttribute('href', 'https://www.ktc.ac.jp/');
    expect(ktcLink).toHaveAttribute('target', '_blank');

    // トップへ戻る
    await user.click(screen.getByRole('button', { name: '別のルートに挑戦する' }));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/`);
  });

  it('中級ルート（M-1 → M-2 → robots.txt → M-3 → GOAL）を完走できる', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);

    await user.click(screen.getByRole('button', { name: /中級/ }));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/mid/start`);

    // M-1: ソースタブのHTMLコメントを確認し、全角数字で送信
    await user.click(screen.getByRole('tab', { name: 'ソースを表示' }));
    expect(screen.getByText(/TODO 本番前に消す/)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'ページ' }));
    await user.type(screen.getByLabelText('パスワード'), '１０');
    await user.click(screen.getByRole('button', { name: '送信' }));
    expect(screen.getByRole('status')).toHaveTextContent('1010(2) = 8+2 = 10');

    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/mid/lab`);

    // M-2: robots.txt 参照とダミー /admin/ の 404 確認
    navigateByAddressBar('/robots.txt');
    expect(screen.getByText(/Disallow: \/mid\/vault-7f3a/)).toBeInTheDocument();

    navigateByAddressBar('/admin/');
    expect(screen.getByText('404')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'コンソール' }));
    expect(screen.getByText(/GET \/admin 404 \(Not Found\)/)).toBeInTheDocument();

    // M-3: 金庫プログラムの実行・エラー・リセット・開錠
    navigateByAddressBar('/mid/vault-7f3a');
    await user.click(screen.getByRole('button', { name: '▶ 実行' }));
    expect(screen.getByRole('status')).toHaveTextContent('先生しか開けられません');

    const editor = screen.getByLabelText('プログラム');
    fireEvent.change(editor, { target: { value: 'invalid' } });
    await user.click(screen.getByRole('button', { name: '▶ 実行' }));
    expect(screen.getByRole('status')).toHaveTextContent('SyntaxError');

    await user.click(screen.getByRole('button', { name: '元に戻す' }));
    expect(editor.value).toContain('const isTeacher = false;');

    fireEvent.change(editor, {
      target: { value: editor.value.replace('isTeacher = false', 'isTeacher = true') },
    });
    await user.click(screen.getByRole('button', { name: '▶ 実行' }));
    expect(screen.getByRole('status')).toHaveTextContent('金庫が開いた！');

    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByText('ぬけ道を見つけた！')).toBeInTheDocument();
  });

  it('上級ルート（H-1 → H-2 → H-3 → GOAL）を完走できる', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);

    await user.click(screen.getByRole('button', { name: /上級/ }));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/high/start`);

    // H-1: Base64 文字列をデコードして遷移
    const encoded = screen.getByTestId('b64-blob').textContent;
    expect(encoded).toBe('L2hpZ2gvZm9yZ2U=');
    navigateByAddressBar(atob(encoded));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/high/forge`);
    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining('0x4B 0x54 0x43'),
      expect.any(String),
    );

    // H-2: コンソールタブ確認後、鍵を送信
    await user.click(screen.getByRole('tab', { name: 'コンソール' }));
    expect(screen.getByText(/0x4B 0x54 0x43/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'ページ' }));

    await user.type(screen.getByLabelText('鍵'), 'KTC');
    await user.click(screen.getByRole('button', { name: '鍛える' }));
    expect(screen.getByRole('status')).toHaveTextContent('0x4B 0x54 0x43 = K T C');

    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/high/gate?admin=false`);
    expect(screen.getByText('閉門')).toBeInTheDocument();
    expect(screen.getByText('admin=false')).toBeInTheDocument();

    // クエリなしでも閉門
    navigateByAddressBar('/high/gate');
    expect(screen.getByText('admin=（なし）')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '門をくぐる' })).not.toBeInTheDocument();

    // H-3: クエリパラメータ改ざんで開門 → ゴール
    navigateByAddressBar('/high/gate?admin=true');
    expect(screen.getByText('開門')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '門をくぐる' }));
    expect(screen.getByText('ぬけ道を見つけた！')).toBeInTheDocument();
  });

  it('戻る・進む・再読み込み・ヒント重複防止・仕様モードが正しく連動する', async () => {
    const user = userEvent.setup();
    render(<App />);

    // ルート未選択時にヒントを見ても加算されない
    await user.click(screen.getByRole('tab', { name: 'ヒント' }));
    const header = screen.getByRole('banner');
    expect(within(header).getByText('0')).toBeInTheDocument();

    // 仕様モード切替
    const specBtn = screen.getByRole('button', { name: '仕様モード' });
    expect(specBtn).toHaveAttribute('aria-pressed', 'false');
    await user.click(specBtn);
    expect(specBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByLabelText('仕様メモ')).toHaveTextContent('仕様メモ：TOP');

    // 初級開始 → ヒントを2回開いてもカウントは 1 のまま
    await user.click(screen.getByRole('tab', { name: 'ページ' }));
    await user.click(screen.getByRole('button', { name: /初級/ }));
    expect(screen.getByLabelText('仕様メモ')).toHaveTextContent('仕様メモ：K-1');

    await user.click(screen.getByRole('tab', { name: 'ヒント' }));
    await user.click(screen.getByRole('tab', { name: 'ページ' }));
    await user.click(screen.getByRole('tab', { name: 'ヒント' }));
    expect(within(header).getByText('1')).toBeInTheDocument();

    // 別ページでヒントを見ると 2 に増える
    navigateByAddressBar('/kids/room1');
    await user.click(screen.getByRole('tab', { name: 'ヒント' }));
    expect(within(header).getByText('2')).toBeInTheDocument();

    // 再読み込みでページタブに戻る
    await user.click(screen.getByLabelText('再読み込み'));
    expect(screen.getByRole('tab', { name: 'ページ' })).toHaveAttribute('aria-selected', 'true');

    // 戻る・進む履歴操作
    await user.click(screen.getByLabelText('戻る'));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/kids/start`);
    expect(screen.getByLabelText('進む')).toBeEnabled();

    await user.click(screen.getByLabelText('進む'));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/kids/room1`);
    expect(screen.getByLabelText('進む')).toBeDisabled();

    // 履歴途中から別ページへ行くと前方履歴がクリアされる
    await user.click(screen.getByLabelText('戻る'));
    navigateByAddressBar('/robots.txt');
    expect(screen.getByLabelText('進む')).toBeDisabled();
  });

  it('タイマー計測・ゴール時停止・ゴール後のヒント非加算・再読み込み時の状態初期化が動作する', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);

    await user.click(screen.getByRole('button', { name: /初級/ }));
    const header = screen.getByRole('banner');
    expect(within(header).getByText('00:00')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(within(header).getByText('00:05')).toBeInTheDocument();

    // K-3 でのファイル操作エッジケース（通常ファイルリネーム・.lock 再設定・拡張子なし・ねこ開封・再読み込みリセット）
    navigateByAddressBar('/kids/room3');
    const renameButtons = screen.getAllByRole('button', { name: 'なまえをかえる' });
    const openButtons = screen.getAllByRole('button', { name: 'ひらく' });

    const diaryInput = screen.getByLabelText('ファイル名 1');
    await user.clear(diaryInput);
    await user.type(diaryInput, 'memo.md');
    await user.click(renameButtons[0]);
    expect(screen.getByRole('status')).toHaveTextContent('なまえを かえたよ');

    await user.click(openButtons[2]);
    expect(screen.getByText('（ねこの しゃしん。かわいい）')).toBeInTheDocument();

    const treasureInput = screen.getByLabelText('ファイル名 2');
    await user.clear(treasureInput);
    await user.type(treasureInput, 'たからばこ');
    await user.click(renameButtons[1]);
    expect(screen.getByRole('status')).toHaveTextContent('「.なし」では ひらけないみたい');

    await user.clear(treasureInput);
    await user.type(treasureInput, 'たからばこ.lock');
    await user.click(renameButtons[1]);
    expect(screen.getByRole('status')).toHaveTextContent('まだ .lock のままだよ');

    // 再読み込みでファイル一覧が初期状態に戻る
    await user.click(screen.getByLabelText('再読み込み'));
    expect(screen.getByLabelText('ファイル名 1')).toHaveValue('えにっき.txt');

    // ゴール到達でタイマーが停止し、ゴール後のヒント閲覧は加算されない
    navigateByAddressBar('/goal');
    const frozenTime = within(header).getByText(/^\d{2}:\d{2}$/).textContent;
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(within(header).getByText(frozenTime)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'ヒント' }));
    expect(within(header).getByText('0')).toBeInTheDocument();
  });
});
