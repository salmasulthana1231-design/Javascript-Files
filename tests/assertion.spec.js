const {test, expect} = require('@playwright/test')

test("Handling Assertions", async ({page})=>{

    //browser launch
    await page.goto('https://www.saucedemo.com')

    //Assert
    await expect(page.locator('[class="login_logo:]')).toBeVisible
    
    //Username & Password
    await page.locator('[name="user-name"]').fill('standard_user')

await expect (page.locator('[name="user-name"]')).toBeVisible()
await expect.soft(page.locator('[name="user-name"]')).toBeVisible()
await expect(page.locator('[name="user-name"]')).toBeEnable()
await expect(page.locator('[name="user-name"]')).toBeEditable()

await page.locator('[name="user-name"]').fill('secret_sauce')
    


})
