import test from "@playwright/test";

test('Create Lead Using Playwright Locators',async({ page }) =>{
    await page.goto('http://leaftaps.com/opentaps/control/main')
    //login into application
    await page.getByRole('textbox',{name:'Username'}).fill('Demosalesmanager')
    await page.getByRole('textbox',{name:'Password'}).fill('crmsfa')
    await page.getByRole('button',{name:'Login'}).click()

    //Click on crm/sfa
    await page.getByText('CRM/SFA').click()

    //Create lead
    await page.getByText('Create Lead').click()
    await page.locator('#createLeadForm_companyName').fill('companyName Test')
    await page.locator("#createLeadForm_firstName").fill('First Name')
    await page.locator("#createLeadForm_lastName").fill('Last Name')
    await page.locator('#createLeadForm_personalTitle').fill('Mrs')
    await page.locator('#createLeadForm_generalProfTitle').fill('Test')
    await page.locator('#createLeadForm_annualRevenue').fill('111111')
    await page.locator('#createLeadForm_departmentName').fill('Department')
    await page.locator('#createLeadForm_primaryPhoneNumber').fill('1234567890')
    await page.getByRole('button',{name:'Create Lead'}).click()


})