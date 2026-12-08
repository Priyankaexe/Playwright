import { expect, test } from "@playwright/test";

test('Alerts',async({page}) =>{
    await page.goto("https://www.leafground.com/alert.xhtml")
    //EventListener for handling alerts
    page.on('dialog', async (dialog:any) => {
        dialog.accept('Playwright')
    })
    //Clicking on alerts
    await page.locator("(//span[text()='Show'])[5]").click()

    //Asserting the entered value in the confirmation result
    await expect(page.locator("#confirm_result")).toHaveText("User entered name as: Playwright")
})