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

  test('should verify page loads with 200 status', async ({ page }) => {
    let pageStatus = 0;
    
    page.on('response', response => {
      if (response.url().includes('saucedemo.com') && response.url().endsWith('/')) {
        pageStatus = response.status();
      }
    });

    await page.goto('https://www.saucedemo.com/');
    
    console.log('Page status:', pageStatus);
    expect(pageStatus).toBe(200);
  });

  test('should check cookies after login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    const cookiesBefore = await page.context().cookies();
    console.log('Cookies before login:', cookiesBefore.length);
    
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    
    await page.waitForURL(/.*inventory/);
    
    const cookiesAfter = await page.context().cookies();
    console.log('Cookies after login:', cookiesAfter.length);
    
    expect(cookiesAfter.length).toBeGreaterThanOrEqual(cookiesBefore.length);
  });

});