import test from"@playwright/test"
import { count } from "node:console"
import { url } from "node:inspector"
test ("frame",async({page})=>{

    await page.goto("https://leafground.com/frame.xhtml")
    const count= page.frames()
    console.log(count.length)

    const frame1=count[1]
    await frame1.locator("#Click").click()
    await page.waitForTimeout(3000)
})

test ("frame locator",async({page})=>{

    await page.goto("https://leafground.com/frame.xhtml")
    await page.frameLocator("#//iframe[1]").locator("#Click").click()
    await page.waitForTimeout(3000)

})

test.only ("frame object", async({page})=>{

  await page.goto("https://leafground.com/frame.xhtml")
  await page.frame({url:"https://leafground.com/default.xhtml"})?.locator("#click").click()
  await page.waitForTimeout(3000)
})