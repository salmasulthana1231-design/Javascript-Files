test("Handling single dropdown",async ({page})=>{

    //Browser Launch
    await page.goto('https://testautomationpractice.blogspot.com/')

    //Select Dropdown
    await page.waitForTimeout(3000)
    
    //1 visible text
    await page.locator('[id="country"]').selectOption("India")

    //2 Label
    await page.locator('id="country"]').selectOption

}