import { test, expect } from '@playwright/test';

test('アプリケーションが起動してタイトルが表示される', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /電脳忍法帖/ })).toBeVisible();
});
