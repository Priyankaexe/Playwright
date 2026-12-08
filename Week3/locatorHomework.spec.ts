import test, { expect } from "@playwright/test";

test.use({
    storageState:'data/storage.json'
})
test('Create Lead',async({ page }) =>{
    let lastname = 'Venkatesan'
    let salutation = 'Mrs'
    //login into salesforce or go to home page (using storage space)
    await page.goto('https://login.salesforce.com/')
    // await page.goto('https://orgfarm-6c84ff365b-dev-ed.develop.lightning.force.com/lightning/page/home')
    await page.locator('input[type="email"]').fill('Priyankasanu000@gmail.com')
    await page.locator('//button[text()="Continue"]').click()
    await page.locator('input[name="password"]').fill("Salesforce@24")
    await page.getByText('Log In',{exact:true}).click()
    //Click on app launcher and navigate to sales
    await page.getByTitle('App Launcher').click()
    await page.getByLabel('View All Applications').click()
    await page.locator('//p[text()="Sales"]').click()
    //create 
    await page.getByRole('link',{name:'Leads'}).click()
    await page.locator("//button[text()='New']").click()
    await page.locator('//button[@aria-label="Salutation"]').click()
    await page.getByText(salutation).click()
    await page.getByRole('textbox',{name:'Last Name'}).fill(lastname)
    await page.getByRole('textbox',{name:'Company'}).fill('Company')
    await page.locator("(//button[text()='Save'])[2]").click()
    await expect(page.locator("//slot[@name='primaryField']")).toHaveText(salutation + ". " + lastname)

})

test('Edit Lead', async({ page }) => {
    test.setTimeout(60000)
    await page.goto('http://leaftaps.com/opentaps/control/main')
    //login into application
    await page.getByRole('textbox',{name:'Username'}).fill('Demosalesmanager')
    await page.getByRole('textbox',{name:'Password'}).fill('crmsfa')
    await page.getByRole('button',{name:'Login'}).click()

    //Click on crm/sfa
    await page.getByText('CRM/SFA').click()
    //Create lead
    await page.locator('//a[text()="Create Lead"]').click()
     await page.locator('#createLeadForm_companyName').fill('companyName Test')
    await page.locator("#createLeadForm_firstName").fill('First Name')
    await page.locator("#createLeadForm_lastName").fill('Last Name')
    await page.locator('//input[@type="submit"]').click()
        await page.waitForLoadState()
    //Edit Lead
    await page.locator("//a[text()='Edit']").click()
    await page.locator('#updateLeadForm_companyName').fill('Updated Company Name');
    await page.locator("//input[@value='Update']").click();
    await expect(page.getByText('Updated Company Name')).toBeVisible();
})

test.only('Create Individuals', async({ page }) => {
    await page.goto('https://login.salesforce.com/')
    // await page.goto('https://orgfarm-6c84ff365b-dev-ed.develop.lightning.force.com/lightning/page/home')
    await page.locator('input[type="email"]').fill('Priyankasanu000@gmail.com')
    await page.locator('//button[text()="Continue"]').click()
    await page.locator('input[name="password"]').fill("Salesforce@24")
    await page.getByText('Log In',{exact:true}).click()
    //Click on app launcher and navigate to individuals
    await page.locator('//button[@title="App Launcher"]').click()
    await page.getByLabel('View All Applications').click()
    await page.waitForLoadState()
    await page.locator('//a[@data-label="Individuals"]').click()
    await page.locator('//div[@title="New"]').click()
    await page.locator('.lastName').fill("Lastname")
    await page.locator('(//button[@title="Save"])[2]').click()
    await expect(page.locator('.uiOutputText')).toContainText('Lastname')
})

test('Edit Individuals',async({page})=>{
    await page.goto('https://login.salesforce.com/')
    // await page.goto('https://orgfarm-6c84ff365b-dev-ed.develop.lightning.force.com/lightning/page/home')
    await page.locator('input[type="email"]').fill('Priyankasanu000@gmail.com')
    await page.locator('//button[text()="Continue"]').click()
    await page.locator('input[name="password"]').fill("Salesforce@24")
    await page.getByText('Log In',{exact:true}).click()
    //Click on app launcher and navigate to individuals
    await page.getByTitle('App Launcher').click()
    await page.getByLabel('View All Applications').click()
    await page.locator('//a[@data-label="Individuals"]').click()
    await page.locator('(//input[@type="search"])[2]').fill("Lastname")
    await page.locator('(//input[@type="search"])[2]').press('Enter')
    await page.locator('.uiMenu').nth(2).click()
    await page.locator('//a[@title="Edit"]').click()
    await page.locator('(//a[@role="combobox"])[1]').click()
    await page.locator('//a[@title="Mr."]').click()
    await page.locator('.firstName').fill('Priyanka')
    await page.locator('.forceActionButton').click()
    await expect(page.locator("(//a[@class='slds-truncate'])[1]")).toContainText('Priyanka lastname')

})
