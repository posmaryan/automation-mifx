const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com/';

test.describe('SauceDemo Login Tests', () => {

  // Positive Tests
  test('1. Login with valid credentials', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('2. Verify dashboard elements after login', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('.inventory_list')).toBeVisible();
  });

  test('3. Logout functionality', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');
    await expect(page).toHaveURL(BASE_URL);
  });

  test('4. Login with uppercase username', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', 'STANDARD_USER');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);
  });

  test('5. Login with leading/trailing spaces', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', ' standard_user ');
    await page.fill('#password', ' secret_sauce ');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);
  });

  // Negative Tests
  test('6. Login with invalid password', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'wrong_pass');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toHaveText(/Username and password do not match/);
  });

  test('7. Login with invalid username', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', 'invalid_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test('8. Login with empty fields', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toHaveText(/Username is required/);
  });

  test('9. Login with empty password', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#user-name', 'standard_user');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toHaveText(/Password is required/);
  });

  test('10. Login with empty username', async ({ page }) => {
    await page.goto(BASE_URL);
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]')).toHaveText(/Username is required/);
  });

});