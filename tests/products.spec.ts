import { test, expect } from '@playwright/test';

test.describe('Products Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
  });

  test('Verify inventory page loaded', async ({ page }) => {
    await expect(page).toHaveURL(/inventory/);
  });

  test('Add product to cart', async ({ page }) => {
    await page.click('#add-to-cart-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });

  test('Remove product from cart', async ({ page }) => {
    await page.click('#add-to-cart-sauce-labs-backpack');
    await page.click('#remove-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });

  test('Sort products (A to Z)', async ({ page }) => {
    await page.selectOption('.product_sort_container', 'az');
  });

  test('Sort products (High to Low)', async ({ page }) => {
    await page.selectOption('.product_sort_container', 'hilo');
  });

});