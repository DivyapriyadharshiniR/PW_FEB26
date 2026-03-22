import test from "@playwright/test"
test ("window handler", async({page})=>{

    await page.goto("https://www.amazon.in/")
    const data= page.locator("#twotabsearchtextbox")
    await data.fill('iphone')
    await data.press('Enter')
    //create promise
    const parentWindow= page.context().waitForEvent('page')
    //perform the action 
    await page.locator("//span[contains(text(),'iPhone 17 Pro 256 GB')]").first().click()
    //resolve
    const child=parentWindow
    const price=await page.locator("(//span[@class='a-price-whole'])[5]").innerText()
    console.log(price)





})