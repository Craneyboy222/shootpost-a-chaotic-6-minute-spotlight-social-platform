import { test, expect } from '@playwright/test';
test.describe('Authentication Tests', () => {
  test('User can sign up', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/home');
  });

  test('User can log in', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password');
    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/home');
  });
});