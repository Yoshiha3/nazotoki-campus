import { test, expect } from '@playwright/test';

const DOMAIN = 'https://ninja-net.ktc';

async function goViaAddressBar(page, target) {
  const addr = page.getByLabel('アドレスバー');
  await addr.fill(target);
  await addr.press('Enter');
}

test.describe('電脳忍法帖 E2E テスト', () => {
  test('初級ルートを最後まで攻略してゴールへ到達できる', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /電脳忍法帖/ })).toBeVisible();

    // 初級開始
    await page.getByRole('button', { name: /初級/ }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/kids/start`);

    // 隠し文字が DOM 上に存在し、背景と同色クラスを持つ
    const hiddenInk = page.locator('.hidden-ink');
    await expect(hiddenInk).toContainText('にんじゃ');

    // 誤答チェックの後に正解入力
    await page.getByLabel('あいことば').fill('ちがう');
    await page.getByRole('button', { name: 'ひらく' }).click();
    await expect(page.getByRole('status')).toContainText('ちがうみたい');

    await page.getByLabel('あいことば').fill('にんじゃ');
    await page.getByRole('button', { name: 'ひらく' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/kids/room1`, {
      timeout: 3000,
    });

    // room2 を経由して room3 へ
    await goViaAddressBar(page, `${DOMAIN}/kids/room2`);
    await expect(page.getByText('おしい！ ここは へや2')).toBeVisible();

    await goViaAddressBar(page, '/kids/room3');
    await expect(page.getByText('たからばこが あった！')).toBeVisible();

    // ロックされたファイルを開こうとするとエラー
    const openButtons = page.getByRole('button', { name: 'ひらく' });
    const renameButtons = page.getByRole('button', { name: 'なまえをかえる' });
    await openButtons.nth(1).click();
    await expect(page.getByRole('status')).toContainText('.lock ファイルは ひらけません');

    // .txt へリネームして開錠→ゴール
    await page.getByLabel('ファイル名 2').fill('たからばこ.txt');
    await renameButtons.nth(1).click();
    await expect(page.getByRole('status')).toContainText('かぎが はずれた！');

    await openButtons.nth(1).click();
    await page.getByRole('button', { name: 'まきものを ひらく' }).click();

    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
    await expect(page.getByText('ぬけ道を見つけた！')).toBeVisible();
    await expect(page.getByRole('link', { name: /近大高専のサイトへ/ })).toHaveAttribute(
      'href',
      'https://www.ktc.ac.jp/',
    );
  });

  test('中級ルートを最後まで攻略してゴールへ到達できる', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /中級/ }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/mid/start`);

    // ソース表示タブで2進数コメントを確認
    await page.getByRole('tab', { name: 'ソースを表示' }).click();
    await expect(page.getByText(/2進数の 1010/)).toBeVisible();
    await page.getByRole('tab', { name: 'ページ' }).click();

    // 10 を送信
    await page.getByLabel('パスワード').fill('10');
    await page.getByRole('button', { name: '送信' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/mid/lab`, {
      timeout: 3000,
    });

    // robots.txt を確認
    await goViaAddressBar(page, '/robots.txt');
    await expect(page.getByText(/Disallow: \/mid\/vault-7f3a/)).toBeVisible();

    // ダミーパス /admin/ で 404
    await goViaAddressBar(page, '/admin/');
    await expect(page.getByText('Not Found:')).toBeVisible();

    // 金庫ページでコードを書き換えて実行
    await goViaAddressBar(page, '/mid/vault-7f3a');
    await page.getByRole('button', { name: '▶ 実行' }).click();
    await expect(page.getByRole('status')).toContainText('先生しか開けられません');

    const editor = page.getByLabel('プログラム');
    const original = await editor.inputValue();
    await editor.fill(original.replace('isTeacher = false', 'isTeacher = true'));
    await page.getByRole('button', { name: '▶ 実行' }).click();

    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/goal`, {
      timeout: 3000,
    });
    await expect(page.getByText('ぬけ道を見つけた！')).toBeVisible();
  });

  test('上級ルートを最後まで攻略してゴールへ到達できる', async ({ page }) => {
    const consoleMessages = [];
    page.on('console', (msg) => consoleMessages.push(msg.text()));

    await page.goto('/');
    await page.getByRole('button', { name: /上級/ }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/high/start`);

    // Base64 を取得してデコード先へ移動
    const encoded = (await page.getByTestId('b64-blob').textContent()).trim();
    const decodedPath = Buffer.from(encoded, 'base64').toString('utf-8');
    expect(decodedPath).toBe('/high/forge');

    await goViaAddressBar(page, decodedPath);
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/high/forge`);

    // 実ブラウザコンソールと偽コンソールタブの両方にログが出ていること
    expect(consoleMessages.some((m) => m.includes('0x4B 0x54 0x43'))).toBe(true);
    await page.getByRole('tab', { name: 'コンソール' }).click();
    await expect(page.getByText(/0x4B 0x54 0x43/)).toBeVisible();
    await page.getByRole('tab', { name: 'ページ' }).click();

    // KTC を送信して最終関門へ
    await page.getByLabel('鍵').fill('KTC');
    await page.getByRole('button', { name: '鍛える' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/high/gate?admin=false`, {
      timeout: 3000,
    });
    await expect(page.getByText('閉門')).toBeVisible();

    // クエリパラメータを true へ改ざん
    await goViaAddressBar(page, `${DOMAIN}/high/gate?admin=true`);
    await expect(page.getByText('開門')).toBeVisible();
    await page.getByRole('button', { name: '門をくぐる' }).click();

    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
    await expect(page.getByText('ぬけ道を見つけた！')).toBeVisible();
  });

  test('戻る・進む・再読み込み・ヒント集計・仕様モード・短縮URLが正しく動作する', async ({ page }) => {
    await page.goto('/');

    // 仕様モード切替
    const specBtn = page.getByRole('button', { name: '仕様モード' });
    await specBtn.click();
    await expect(specBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByLabel('仕様メモ')).toContainText('仕様メモ：TOP');

    // ルート開始とヒント重複カウント防止
    await page.getByRole('button', { name: /初級/ }).click();
    await expect(page.getByLabel('仕様メモ')).toContainText('仕様メモ：K-1');

    await page.getByRole('tab', { name: 'ヒント' }).click();
    await page.getByRole('tab', { name: 'ページ' }).click();
    await page.getByRole('tab', { name: 'ヒント' }).click();
    await expect(page.locator('header')).toContainText('ヒント 1');

    // 再読み込みでページタブへ戻る
    await page.getByLabel('再読み込み').click();
    await expect(page.getByRole('tab', { name: 'ページ' })).toHaveAttribute('aria-selected', 'true');

    // 短縮URL (/mid) が /mid/start へ解決される
    await goViaAddressBar(page, '/mid');
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/mid/start`);

    // 戻る・進む
    await page.getByLabel('戻る').click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/kids/start`);
    await page.getByLabel('進む').click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/mid/start`);
  });
});
