///<reference types="node"/>
import { expect, test } from "@playwright/test";
import path from "path";

test('File Upload',async({page}) =>{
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
    await page.locator('//input[@placeholder="Search apps or items..."]').fill('Accounts')
    await page.getByRole('link',{name:'Accounts'}).click()
    await page.locator('div[title="New"]').click()
    await page.locator('input[name="Name"]').fill('Priyanka')
    await page.locator('button[aria-label="Rating"]').click()
    await page.locator('span[title="Warm"]').click()
    await page.locator('button[aria-label="Type"]').click()
    await page.locator('span[title="Prospect"]').click()
    await page.locator('button[aria-label="Industry"]').click()
    await page.locator('span[title="Banking"]').click()
    await page.locator('button[aria-label="Ownership"]').click()
    await page.locator('span[title="Public"]').click()
    await page.locator('(//button[text()="Save"])[2]').click()
    await expect(page.locator('.slds-page-header__title').nth(1)).toContainText('Priyanka')
    await page.locator('//input[@type="file"]').setInputFiles('data/img1.jpg')
    await page.locator('//span[text()="Done"]').click()
    await expect(page.locator('span[title="img1"]')).toBeVisible()
})