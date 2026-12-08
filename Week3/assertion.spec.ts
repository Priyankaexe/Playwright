import { expect, test } from "@playwright/test";

test("assertion test", async ({ page }) => {
    
    await page.goto("https://leafground.com/input.xhtml");
    //validate disabled textbox
    await expect(page.locator('input[placeholder="Disabled"]')).toBeDisabled()

    //validate enabled textbox
    await expect(page.locator('(//input[@role="textbox"])[1]')).toBeEnabled()
    page.locator('(//input[@role="textbox"])[1]').fill("Priyanka")

    //soft assertion and fill data
    await expect.soft(page.locator('input[placeholder="Your email and tab"]')).toBeDisabled()
    let city = page.locator('.city')
    await city.clear()
    city.fill("Playwright Learning")
    page.waitForTimeout(2000)

});