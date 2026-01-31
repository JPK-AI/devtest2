import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.goto('/');

    // Expect a title "to contain" a substring.
    // This matches the default Next.js template provided title or what's in layout
    // You should update this to match your actual app title
    await expect(page).toHaveTitle(/App|JPK/i);
});

test('check for 404 page', async ({ page }) => {
    await page.goto('/non-existent-page');
    // Check if the 404 text is present
    await expect(page.getByText('Page Not Found')).toBeVisible();
});
