import { test, expect } from '@playwright/test';
test.describe('User Profile Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password');
    await page.click('button[type=submit]');
  });

  test('User can view profile', async ({ page }) => {
    await page.goto('/user/testuser');
    await expect(page.locator('.profile-banner')).toBeVisible();
    await expect(page.locator('.profile-posts')).toBeVisible();
  });

  test('User can decorate profile', async ({ page }) => {
    await page.goto('/user/testuser/decorate');
    await page.setInputFiles('input[type=file]', 'path/to/decorations.jpg');
    await page.click('button[type=submit]');
    await expect(page.locator('.profile-banner')).toHaveAttribute('src', /decorations.jpg/);
  });
});