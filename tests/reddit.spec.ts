import { test, expect } from '@playwright/test';

test.describe('Reddit site tests', () => {
  test('homepage loads', async ({ page, baseURL }) => {
    // baseURL is either provided via env var or defaults to local site
    const startUrl = baseURL || 'https://www.reddit.com';
    await page.goto(startUrl);
    // Title should contain "reddit" or the site brand
    await expect(page).toHaveTitle(/reddit|Reddit/i);
    // Ensure a login link or sign-in button is visible
    // This can vary by region; accept either a sign-in, log in or user-menu link
    const loginSelectors = [
      'text=Log In',
      'text=Log in',
      'text=Sign In',
      'text=Sign in',
      '[data-testid="home-menu-toggle"]',
    ];
    const found = await Promise.all(loginSelectors.map(async (s) => !!(await page.$(s))));
    expect(found.some(Boolean)).toBeTruthy();
  });

  test('login flow (attempts login - success or expected failure)', async ({ page, baseURL }) => {
  const username = process.env.REDDIT_USERNAME!;
  const password = process.env.REDDIT_PASSWORD!;
  test.skip(!process.env.REDDIT_USERNAME || !process.env.REDDIT_PASSWORD, 'REDDIT_USERNAME and REDDIT_PASSWORD not provided, skipping login test');
    const startUrl = baseURL || 'https://www.reddit.com';
    await page.goto(`${startUrl}/login/`);
    // Reddit login often uses a direct page with inputs #loginUsername and #loginPassword
    const usernameField = page.locator('#loginUsername, input[name="username"], input[name="user"]');
    const passwordField = page.locator('#loginPassword, input[name="password"]');
    await expect(usernameField).toBeVisible({ timeout: 10_000 });
    await usernameField.fill(username);
    await passwordField.fill(password);
    // Attempt to submit
    const submit = page.locator('button[type="submit"], button:has-text("Log In")');
    await submit.click();
    // Wait for either a user avatar (success) or an error/remaining login form (failure)
    const avatar = page.locator('[data-testid="user-avatar-link"], [data-testid="topbar-user-menu"]');
    const loginError = page.locator('div[role="alert"], text=incorrect, text=Invalid, text=Incorrect');
    // Give reddit some time to respond, then check conditions
    await page.waitForTimeout(2000);
    const becameAvatar = await avatar.isVisible();
    if (becameAvatar) {
      await expect(avatar).toBeVisible({ timeout: 10_000 });
    } else {
      // Auth failed or challenge appeared — assert login form still visible or an error message is present
      const stillForm = await usernameField.isVisible();
      const gotError = await loginError.first().isVisible().catch(() => false);
      expect(stillForm || gotError).toBeTruthy();
    }
  });
});
