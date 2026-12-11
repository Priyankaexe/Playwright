///<reference types="node"/>
import { expect, test } from "@playwright/test";
import path from "path";

test('Multiple File Upload',async({page}) =>{
    await page.goto('https://www.leafground.com/file.xhtml')
    const fileUploadReferences = page.locator('(//input[@type="file"])[2]')
    await fileUploadReferences.setInputFiles([
        path.join(__dirname, '../../../data/img1.jpg'),
        path.join(__dirname, '../../../data/img2.jpg')
    ])
    expect(page.locator(".ui-fileupload-filename").nth(1)).toContainText("img1.jpg")
    expect(page.locator(".ui-fileupload-filename").nth(2)).toContainText("img2.jpg")
})