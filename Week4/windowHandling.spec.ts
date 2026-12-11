import { expect, test } from "@playwright/test";

test('Window Handling',async({page,context}) =>{
    await page.goto('http://leaftaps.com/opentaps/control/main')
    page.on('dialog', async (dialog:any) => {
        dialog.accept()
    })
    //login into application
    await page.getByRole('textbox',{name:'Username'}).fill('Demosalesmanager')
    await page.getByRole('textbox',{name:'Password'}).fill('crmsfa')
    await page.getByRole('button',{name:'Login'}).click()

    //Click on crm/sfa
    await page.getByText('CRM/SFA').click()
    await page.locator("//a[text()='Leads']").click()
    await page.getByRole('link',{name:'Merge Leads'}).click()
        let parentWin = context.waitForEvent('page')
    await page.getByRole('link',{name:'Lookup'}).nth(0).click()
    let childWin = await parentWin

    await childWin.locator('(//tbody//tr[1]//td//div//a)[1]').click()
            let parentWin2 = context.waitForEvent('page')
    await page.getByRole('link',{name:'Lookup'}).nth(1).click()
    let childWin2 = await parentWin2
    await childWin2.locator('(//tbody//tr//td//div//a)[6]').click()
    await page.locator('.buttonDangerous').click()
    expect(await page.title()).toBe('View Lead | opentaps CRM')
})