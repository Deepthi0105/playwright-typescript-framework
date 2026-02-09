import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login Tests', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    
    await expect(page).toHaveURL(/.*inventory/);
    await expect(loginPage.productsTitle).toHaveText('Products');
  });

  test('should show error with invalid credentials', async ({ page }) => {
    await loginPage.login('invalid_user', 'wrong_password');
    
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('should show error when username is empty', async ({ page }) => {
    await loginPage.login('', 'secret_sauce');
    
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('should show error when password is empty', async ({ page }) => {
    await loginPage.login('standard_user', '');
    
    await expect(loginPage.errorMessage).toBeVisible();
  });
});     