import test, { chromium } from "@playwright/test";

test("launch browser instance", async({page}) => {
    //Using Webkit configured in config
    await page.goto(`https://www.redbus.in`)
    let pageTitle =  await page.title()
    let pageURL = page.url()
    if(pageTitle == 'Bus Booking Online and Train Tickets at Lowest Price - redBus'){
        console.log("The page title matches")
    }else{
        console.log("Page title does not match")
    }

    let browser = await chromium.launch({headless:false,channel:"msedge"})
    let context = await browser.newContext()
    let pageIsolate = await context.newPage()
    await pageIsolate.goto(`https://www.flipkart.com`)
    let pageTitleEdge = await pageIsolate.title()
    let pageUrlEdge = pageIsolate.url()
        if(pageTitleEdge == 'Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!'){
        console.log("The page title matches")
    }else{
        console.log("Page title does not match")
    }

})

