import { test, expect } from '@playwright/test';
import { HomePage } from './pages/homePage';

test.describe('Playwright Demo Website', () => {
  test('homepage loads with hero and nav', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await expect(home.hero).toBeVisible();
    await expect(home.navLinks).toHaveCount(3);
    await expect(page).toHaveTitle(/Playwright Example Site/);
  });

  test('can open about page', async ({ page }) => {
    await page.goto('/about.html');
    await expect(page.locator('h1')).toHaveText('About this site');
  });

  test('submit contact form shows status message', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.submitContact('Tester', 'tester@example.com', 'Testing');
    await expect(home.status).toContainText("Thanks");
  });

  test('404 page renders for unknown path', async ({ page }) => {
    await page.goto('/not-exist', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toHaveText(/404/);
  });
});
