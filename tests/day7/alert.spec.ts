import test from '@playwright/test'
test ("auto dismiss",async({page})=>{

    await page.goto("https://leafground.com/alert.xhtml")
    await page.locator("(//span[text()='Show'])[2]").click()
    await page.waitForTimeout(3000)


})

test ("page.once",async({page})=>{
    page.once('dialog',alertType=>{
        const message = alertType.message()
        console.log(message)
        const type = alertType.type
        console.log(type)
        alertType.accept()
    })
      await page.goto("https://leafground.com/alert.xhtml")
    await page.locator("(//span[text()='Show'])[1]").click()
    await page.waitForTimeout(3000)

})

test.only("page.ON",async({page})=>{
     
        page.on('dialog', async (dialog) => {

    page.on('dialog',alertType=>{
        const message = alertType.message()
        console.log(message)
        const type = alertType.type()
        console.log(type)
        alertType.accept('DIVYA')
        
        })
  })

        await page.goto("https://leafground.com/alert.xhtml")
        await page.locator("(//span[text()='Show'])[5]").click()
        await page.waitForTimeout(3000)
       

})