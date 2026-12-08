import test, { expect } from "@playwright/test";

test('PVR Ticketing',async({ page }) =>{
    await page.goto('https://www.pvrcinemas.com/')
    await page.getByRole('heading',{name:"Chennai"}).click()
    await page.getByText('Cinema',{exact:true}).click()
    await page.locator('//span[text()="Select Cinema"]').click()

    await page.getByText('INOX The Marina Mall, OMR, Chennai',{exact:true}).click()
    await page.locator('(//li[@class="p-dropdown-item"])[2]').click()
    await page.locator('//li[@data-pc-section="item"]').first().click()
    await page.locator('//li[@data-pc-section="item"]').first().click()
    await page.getByLabel('Submit').click()

    await page.getByRole('button',{name:"Accept"}).click()
    await page.locator('//span[@id="CL.CLUB|M:27"]').click()
    // await page.waitForTimeout(5000)
    await expect(page.locator('//div[@class="seat-number"]')).toHaveText('M27')
    await expect(page.locator('//div[@class="ticket-price"]').last()).toHaveText('183.80')
    await expect(page.title()).resolves.toMatch('PVR Cinemas')
    await page.getByText('Proceed').click()

})