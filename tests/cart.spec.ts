import { test, expect } from '@playwright/test';

test.describe('Cart Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
  });

  test('Open cart page', async ({ page }) => {
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart/);
  });

  test('Verify product in cart', async ({ page }) => {
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('.shopping_cart_link');

    await expect(page.locator('.inventory_item_name')).toBeVisible();
  });

  test('Remove product from cart page', async ({ page }) => {
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('.shopping_cart_link');

    await page.click('#remove-sauce-labs-backpack');
    await expect(page.locator('.cart_item')).not.toBeVisible();
  });

});