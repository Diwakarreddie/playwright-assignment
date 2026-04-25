import { test, expect } from '@playwright/test';
import { getTestData } from '../utils/testData';

const users = getTestData('test-data/users.json');

test.describe('Login Tests', () => {

  users.forEach((user: any) => {

    test(`Login test for ${user.username}`, async ({ page }) => {

      await page.goto('https://www.saucedemo.com/');

      await page.fill('#user-name', user.username);
      await page.fill('#password', user.password);

      await page.click('#login-button');

      if (user.valid) {
        await expect(page).toHaveURL(/inventory/);
      } else {
        await expect(page.locator('[data-test="error"]')).toBeVisible();
      }

    });

  });

});