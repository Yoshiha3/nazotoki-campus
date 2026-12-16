import { test, expect } from '@playwright/test';

const DOMAIN = 'https://ninja-net.ktc';

async function goViaAddressBar(page, target) {
  const addr = page.getByLabel('アドレスバー');
  await addr.fill(target);
  await addr.press('Enter');
}

test.describe('ナゾトキ・キャンパス E2E テスト', () => {
  test('小学生向けコースを完走してゴールへ到達できる', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'ナゾトキ・キャンパス' })).toBeVisible();

    await page.locator('button[data-route="kids"]').click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/kids`);

    await expect(page.locator('.hidden-ink')).toContainText('こうせん');
    await page.getByLabel('あいことば').fill('コウセン');
    await page.getByRole('button', { name: '回答する' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/kids/room1`, {
      timeout: 5000,
    });

    await goViaAddressBar(page, '/kids/room2/');
    await expect(page.getByRole('heading', { name: 'おしい！ ここは へや2' })).toBeVisible();

    await goViaAddressBar(page, '/kids/room3/');
    await page.getByLabel('ファイル名 2').fill('たからばこ.txt');
    await page.getByRole('button', { name: 'なまえをかえる' }).nth(1).click();
    await page.getByRole('button', { name: 'ひらく' }).nth(1).click();
    await page.getByRole('button', { name: /まきものを ひらく/ }).click();

    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
    await expect(page.getByLabel('プレイ記録')).toContainText('小学生向け');
    await expect(page.getByRole('link', { name: /近大高専のサイトへ/ })).toHaveAttribute(
      'href',
      'https://www.ktc.ac.jp/',
    );
  });

  test('中学生向けコース（CSS文字列判定含む）を完走できる', async ({ page }) => {
    await page.goto('/');
    await page.locator('button[data-route="jhs"]').click();

    await page.getByRole('tab', { name: 'ソースを表示' }).click();
    await expect(page.getByText(/id="ktc2026"/)).toBeVisible();
    await page.getByRole('tab', { name: 'ページ' }).click();

    await page.getByLabel('id 属性の値').fill('ktc2026');
    await page.getByRole('button', { name: '回答する' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/jhs/52351857`, {
      timeout: 5000,
    });

    await page.getByLabel('CSSコード').fill('.door { display: block; }');
    await page.getByRole('button', { name: '適用' }).click();
    await page.getByRole('button', { name: /次の部屋への扉を開く/ }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/jhs/c475c5c7`);

    await page.getByLabel('出力される数字').fill('20');
    await page.getByRole('button', { name: '回答する' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/goal`, {
      timeout: 5000,
    });
  });

  test('近大高専生向けコース（C言語文字列判定含む）を完走できる', async ({ page }) => {
    await page.goto('/');
    await page.locator('button[data-route="students"]').click();

    const editor = page.getByLabel('プログラム');
    const original = await editor.inputValue();
    await editor.fill(original.replace('i < 10', 'i <= 10'));
    await page.getByRole('button', { name: '▶ 実行' }).click();
    await expect(page.getByLabel('実行出力')).toContainText('55');
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/students/74cea4e1`, {
      timeout: 5000,
    });

    await page.getByLabel('実行結果').fill('false');
    await page.getByRole('button', { name: '回答する' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/students/692f280e`, {
      timeout: 5000,
    });

    await goViaAddressBar(page, '/students/room-24/');
    await page.getByRole('button', { name: 'ゴールへ進む' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
  });

  test('一般の方向けコース（robots.txt・行列・adminパラメータ）を完走できる', async ({ page }) => {
    await page.goto('/');
    await page.locator('button[data-route="adults"]').click();

    await goViaAddressBar(page, '/robots.txt');
    await expect(page.getByText(/Disallow: \/adults\/archive-7f3a\//)).toBeVisible();

    await goViaAddressBar(page, '/adults/archive-7f3a/');
    await page.getByLabel('行列とベクトルの積').fill('(8, 9)');
    await page.getByRole('button', { name: '回答する' }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(
      `${DOMAIN}/adults/7682cce6?admin=false`,
      { timeout: 5000 },
    );

    await goViaAddressBar(page, '/adults/7682cce6?admin=true');
    await page.getByRole('button', { name: /門をくぐる/ }).click();
    await expect(page.getByLabel('アドレスバー')).toHaveValue(`${DOMAIN}/goal`);
  });

  test('仕様モード・ヒント重複防止・390px幅で横スクロールが出ないことを確認する', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(hasHorizontalOverflow).toBe(false);

    const specBtn = page.getByRole('button', { name: '仕様モード' });
    await specBtn.click();
    await expect(page.getByLabel('仕様メモ')).toContainText('仕様メモ：G-01');

    await page.locator('button[data-route="kids"]').click();
    await page.getByRole('tab', { name: 'ヒント' }).click();
    await page.getByRole('tab', { name: 'ページ' }).click();
    await page.getByRole('tab', { name: 'ヒント' }).click();
    await expect(page.locator('header')).toContainText('ヒント 1');
  });
});
