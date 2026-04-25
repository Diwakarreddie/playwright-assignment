import { test, expect } from '@playwright/test';

test.describe('Checkout Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('.shopping_cart_link');
    await page.click('#checkout');
  });

  test('Checkout with valid details', async ({ page }) => {
    await page.fill('#first-name', 'Diwakar');
    await page.fill('#last-name', 'Reddy');
    await page.fill('#postal-code', '560001');

    await page.click('#continue');
    await page.click('#finish');

    await expect(page.locator('.complete-header'))
      .toHaveText('Thank you for your order!');
  });

  test('Checkout with empty fields (negative)', async ({ page }) => {
    await page.click('#continue');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

});