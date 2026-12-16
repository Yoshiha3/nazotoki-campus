import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, within, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';
import { TRANSITION_DELAY_MS } from '../components/AnswerForm.jsx';
import { DOMAIN } from '../utils/router.js';
import { PLAY_STORAGE_KEY } from '../utils/storage.js';

function navigateByAddressBar(url) {
  const input = screen.getByLabelText('アドレスバー');
  fireEvent.change(input, { target: { value: url } });
  fireEvent.keyDown(input, { key: 'Enter' });
}

beforeEach(() => {
  window.sessionStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('App 結合テスト（4コース基盤）', () => {
  it('初期状態でトップ画面・4コースカードが表示され、仕様モードはOFFである', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'ナゾトキ・キャンパス' })).toBeInTheDocument();
    expect(screen.getByText('未選択')).toBeInTheDocument();
    expect(screen.getByText('--:--')).toBeInTheDocument();
    expect(screen.getByLabelText('戻る')).toBeDisabled();
    expect(screen.getByLabelText('進む')).toBeDisabled();
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/`);
    expect(screen.queryByLabelText('仕様メモ')).not.toBeInTheDocument();

    expect(screen.getByRole('button', { name: /小学生向け/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /中学生向け/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /近大高専生向け/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /一般の方向け/ })).toBeInTheDocument();
  });

  it('小学生向けコース（K-1 → K-2 → K-2b → K-3 → GOAL）を完走できる', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);

    const card = document.querySelector('button[data-route="kids"]');
    await user.click(card);
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/kids`);

    // 空欄・誤答のエラー確認
    await user.click(screen.getByRole('button', { name: '回答する' }));
    expect(screen.getByRole('status')).toHaveTextContent('答えを入力してください。');

    await user.type(screen.getByLabelText('あいことば'), 'ちがう');
    await user.click(screen.getByRole('button', { name: '回答する' }));
    expect(screen.getByRole('status')).toHaveTextContent('もう一度考えてみよう。');

    // カタカナ別解で正解 → 2.6秒後に自動遷移（多重送信防止確認含む）
    await user.clear(screen.getByLabelText('あいことば'));
    await user.type(screen.getByLabelText('あいことば'), 'コウセン');
    await user.click(screen.getByRole('button', { name: '回答する' }));
    expect(screen.getByRole('status')).toHaveTextContent('正解！');
    expect(screen.getByRole('button', { name: '回答する' })).toBeDisabled();

    act(() => {
      vi.advanceTimersByTime(TRANSITION_DELAY_MS);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/kids/room1`);

    // 補助ページ room2 → room3
    navigateByAddressBar('/kids/room2/');
    expect(screen.getByRole('heading', { name: 'おしい！ ここは へや2' })).toBeInTheDocument();

    navigateByAddressBar('/kids/room3/');
    const openButtons = screen.getAllByRole('button', { name: 'ひらく' });
    const renameButtons = screen.getAllByRole('button', { name: 'なまえをかえる' });

    await user.click(openButtons[1]);
    expect(screen.getByRole('status')).toHaveTextContent('.lock ファイルは ひらけません');

    const treasureInput = screen.getByLabelText('ファイル名 2');
    await user.clear(treasureInput);
    await user.type(treasureInput, 'たからばこ.txt');
    await user.click(renameButtons[1]);
    expect(screen.getByRole('status')).toHaveTextContent('かぎが はずれた！');

    await user.click(openButtons[1]);
    await user.click(screen.getByRole('button', { name: /まきものを ひらく/ }));

    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
    expect(screen.getByLabelText('プレイ記録')).toHaveTextContent('小学生向け');

    // 再挑戦で記録消去してトップへ
    await user.click(screen.getByRole('button', { name: '別のルートに挑戦する' }));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/`);
    expect(window.sessionStorage.getItem(PLAY_STORAGE_KEY)).toBeNull();
  });

  it('中学生向けコース（J-1 → J-2 CSS文字列判定 → J-3 → GOAL）を完走できる', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);

    await user.click(document.querySelector('button[data-route="jhs"]'));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/jhs`);

    // J-1: ソースタブでコメントと id を確認
    await user.click(screen.getByRole('tab', { name: 'ソースを表示' }));
    expect(screen.getByText(/id="ktc2026"/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'ページ' }));

    await user.type(screen.getByLabelText('id 属性の値'), 'KTC2026');
    await user.click(screen.getByRole('button', { name: '回答する' }));
    act(() => {
      vi.advanceTimersByTime(TRANSITION_DELAY_MS);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/jhs/52351857`);

    // J-2: CSS 編集（初期適用は非表示 → block 変更で扉出現 → 元に戻す → 再適用 → 扉押下）
    await user.click(screen.getByRole('button', { name: '適用' }));
    expect(screen.getByRole('status')).toHaveTextContent('隠れたまま');

    const cssInput = screen.getByLabelText('CSSコード');
    fireEvent.change(cssInput, { target: { value: '.door { display: block; }' } });
    await user.click(screen.getByRole('button', { name: '適用' }));
    expect(screen.getByRole('button', { name: /次の部屋への扉を開く/ })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '元に戻す' }));
    expect(screen.queryByRole('button', { name: /次の部屋への扉を開く/ })).not.toBeInTheDocument();

    fireEvent.change(cssInput, { target: { value: '.door { /* display: none; */ }' } });
    await user.click(screen.getByRole('button', { name: '適用' }));
    await user.click(screen.getByRole('button', { name: /次の部屋への扉を開く/ }));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/jhs/c475c5c7`);

    // J-3: Python 読解
    await user.type(screen.getByLabelText('出力される数字'), '２０');
    await user.click(screen.getByRole('button', { name: '回答する' }));
    act(() => {
      vi.advanceTimersByTime(TRANSITION_DELAY_MS);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
  });

  it('近大高専生向けコース（S-1 C言語文字列判定 → S-2 → S-3 → room-24 → GOAL）を完走できる', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);

    await user.click(document.querySelector('button[data-route="students"]'));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/students`);

    // S-1: 未修正で実行すると擬似出力 45
    await user.click(screen.getByRole('button', { name: '▶ 実行' }));
    expect(screen.getByLabelText('実行出力')).toHaveTextContent('45');

    // 構文エラー → 元に戻す → i <= 10 に修正して出力 55
    const editor = screen.getByLabelText('プログラム');
    fireEvent.change(editor, { target: { value: 'broken' } });
    await user.click(screen.getByRole('button', { name: '▶ 実行' }));
    expect(screen.getByRole('status')).toHaveTextContent('コンパイルエラー');

    await user.click(screen.getByRole('button', { name: '元に戻す' }));
    expect(editor.value).toContain('i < 10');

    fireEvent.change(editor, { target: { value: editor.value.replace('i < 10', 'i <= 10') } });
    await user.click(screen.getByRole('button', { name: '▶ 実行' }));
    expect(screen.getByLabelText('実行出力')).toHaveTextContent('55');
    expect(screen.getByRole('status')).toHaveTextContent('正解！');

    act(() => {
      vi.advanceTimersByTime(TRANSITION_DELAY_MS);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/students/74cea4e1`);

    // S-2: Java 読解
    await user.type(screen.getByLabelText('実行結果'), 'FALSE');
    await user.click(screen.getByRole('button', { name: '回答する' }));
    act(() => {
      vi.advanceTimersByTime(TRANSITION_DELAY_MS);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/students/692f280e`);

    // S-3: 微分 → /students/room-24/ → ゴールボタン
    navigateByAddressBar('/students/room-24/');
    await user.click(screen.getByRole('button', { name: 'ゴールへ進む' }));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
  });

  it('一般の方向けコース（A-1 robots.txt → A-2 行列 → A-3 パラメータ厳密判定 → GOAL）を完走できる', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<App />);

    await user.click(document.querySelector('button[data-route="adults"]'));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/adults`);

    // A-1: robots.txt とダミー /admin/ の404
    navigateByAddressBar('/robots.txt');
    expect(screen.getByText(/Disallow: \/adults\/archive-7f3a\//)).toBeInTheDocument();

    navigateByAddressBar('/admin/');
    expect(screen.getByText('ページが見つかりません')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'コンソール' }));
    expect(screen.getByText(/GET \/admin 404 \(Not Found\)/)).toBeInTheDocument();

    // A-2: 2×2行列と2×1列ベクトルの表示を確認し、括弧・全角・読点付き別解で正解
    navigateByAddressBar('/adults/archive-7f3a/');
    expect(screen.getByRole('group', { name: '行列と列ベクトルの積' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('行列とベクトルの積'), '（８、９）');
    await user.click(screen.getByRole('button', { name: '回答する' }));
    act(() => {
      vi.advanceTimersByTime(TRANSITION_DELAY_MS);
    });
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/adults/7682cce6?admin=false`);
    expect(screen.getByText('閉門')).toBeInTheDocument();

    // A-3: 重複指定 ?admin=false&admin=true は拒否され、厳密な ?admin=true のみ開門
    navigateByAddressBar('/adults/7682cce6?admin=false&admin=true');
    expect(screen.getByText('閉門')).toBeInTheDocument();
    expect(screen.getByText(/重複指定は無効/)).toBeInTheDocument();

    navigateByAddressBar('/adults/7682cce6?admin=true');
    expect(screen.getByText('開門')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /門をくぐる/ }));
    expect(screen.getByLabelText('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
  });

  it('未計測ゴール・途中ステージ直アクセス案内・ヒント重複防止・sessionStorage復元・仕様モードが仕様どおりに動作する', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);

    // 未計測で直接ゴールを開くと記録欄を出さない
    navigateByAddressBar('/goal');
    expect(screen.queryByLabelText('プレイ記録')).not.toBeInTheDocument();

    // 正規ドメイン以外の https://... は二重URLにならずそのまま 404 表示・コンソール記録される
    navigateByAddressBar('https://a');
    expect(screen.getByLabelText('アドレスバー')).toHaveValue('https://a');
    expect(screen.getByText('ページが見つかりません')).toBeInTheDocument();
    expect(screen.getByText('https://a')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'コンソール' }));
    expect(screen.getByText(/GET https:\/\/a 404 \(Not Found\)/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'ページ' }));

    // 未計測で途中ステージを開くと開始ページ案内が出る
    navigateByAddressBar('/kids/room1');
    expect(screen.getByRole('note')).toHaveTextContent('タイム計測はまだ始まっていません');

    // 案内ボタンからステージ1へ移動して計測開始
    await user.click(screen.getByRole('button', { name: '小学生向け ステージ1へ' }));
    const header = screen.getByRole('banner');
    expect(within(header).getByText('小学生向け')).toBeInTheDocument();

    // ヒントを同じステージで2回開いてもカウントは 1 のまま
    await user.click(screen.getByRole('tab', { name: 'ヒント' }));
    await user.click(screen.getByRole('tab', { name: 'ページ' }));
    await user.click(screen.getByRole('tab', { name: 'ヒント' }));
    expect(within(header).getByText('1')).toBeInTheDocument();

    // 仕様モード切替
    await user.click(screen.getByRole('button', { name: '仕様モード' }));
    expect(screen.getByLabelText('仕様メモ')).toHaveTextContent('仕様メモ：K-1');

    // タブ再読込相当（再マウント）でも sessionStorage からルート・ヒント数が維持される
    unmount();
    render(<App />);
    const reloadedHeader = screen.getByRole('banner');
    expect(within(reloadedHeader).getByText('小学生向け')).toBeInTheDocument();
    expect(within(reloadedHeader).getByText('1')).toBeInTheDocument();
  });
});
