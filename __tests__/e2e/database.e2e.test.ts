import { test, expect } from '@playwright/test';

test('User can create a post and see it in the spotlight', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.click('text=Create Post');
  await page.fill('textarea[name="content"]', 'My Test Post');
  await page.click('text=Submit');
  await page.waitForSelector('text=My Test Post', { timeout: 6000 });
  expect(await page.isVisible('text=My Test Post')).toBe(true);
});

test('User can search and find relevant posts', async ({ page }) => {
  await page.goto('http://localhost:3000/search');
  await page.fill('input[name="search"]', 'Test Post');
  await page.click('text=Search');
  await page.waitForSelector('text=My Test Post');
  expect(await page.isVisible('text=My Test Post')).toBe(true);
});