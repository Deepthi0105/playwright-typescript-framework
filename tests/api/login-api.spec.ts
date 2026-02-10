import { test, expect } from '@playwright/test';

test.describe('Login API Tests', () => {

  test('should capture network requests during login', async ({ page }) => {
    const requests: string[] = [];
    
    // Listen to all requests
    page.on('request', request => {
      requests.push(request.url());
    });

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    
    await page.waitForURL(/.*inventory/);
    
    console.log('Total requests:', requests.length);
    console.log('URLs requested:', requests);
    
    expect(requests.length).toBeGreaterThan(0);
  });

});