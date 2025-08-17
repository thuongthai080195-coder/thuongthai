import { test, expect } from '@playwright/test';

test('Add first product (Blue Top) to cart', async ({ page }) => {

    await page.goto('https://automationexercise.com');
    await page.locator('.features_items').scrollIntoViewIfNeeded();
    const firstProduct = page.locator('.product-image-wrapper').first();
    await firstProduct.hover();
    await firstProduct.locator('.product-overlay a:has-text("Add to cart")').click();
    await expect(page.locator('.modal-content')).toBeVisible();
    await page.locator('button:has-text("Continue Shopping")').click();
    await page.click('a[href="/view_cart"]');
    await expect(page.locator('td.cart_description')).toContainText('Blue Top');
});
