import { test, expect } from '@playwright/test';

test.describe('User Login', () => {
    test('Login with correct credentials', async ({ page }) => {
        await page.goto('https://automationexercise.com');
        await page.click('a[href="/login"]');
        await expect(page.locator('text=Login to your account')).toBeVisible();

        await page.fill('input[data-qa="login-email"]', 'your_registered_email@example.com');
        await page.fill('input[data-qa="login-password"]', 'yourpassword');
        await page.click('button[data-qa="login-button"]');
        await expect(page.locator('text=Login to your account')).toBeVisible();
    });
});