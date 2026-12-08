import test from "@playwright/test";

test('locator', async ({ page }) => {
    // Login to Salesforce, then save the authenticated session.
    await page.goto('https://login.salesforce.com');
    await page.locator('input[type="email"]').fill('Priyankasanu000@gmail.com');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.locator('input[name="password"]').fill('Salesforce@24');
    await page.getByText('Log In', { exact: true }).click();

    await page.waitForTimeout(80000)
    await page.context().storageState({ path: 'data/storage.json' });
});