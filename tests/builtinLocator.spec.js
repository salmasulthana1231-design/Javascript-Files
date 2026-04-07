
import{test, expect} from '@playwright/test'

test{"Handling Builtin Locators" , async function ({page}){

    //browser launch
    await page.goto ('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')


    //ALT Text
    let orangeLogo = await page.getbyAltText("company-branding")
    await expect(orangeLogo).toBeVisible()

    //PLACEHOLDER
    await page.getbyPlaceholder('Usernme').fill('Admin')
    await page.waitForTimeout(2000) 
    await page.getbyPlaceholder("Password").fill('Admin123')


    //ROLE
    await page.getbyRole('button', {name: "login"}). click()
    await page.waitForTimeout(2000)

    //ASSERT
    let username = await page.locator('[class="oxd-userdropdown-nam"]').textContent()
    console.log(username)

    //TEXT
    await expect(page.getByText(username)).toBeVisible()

    //LABEL
    await expect(page.getbyLabel('Sidepanel')).toBeVisible()

    //TITLE
    awaitpage.getbyTitle('Help')


}



}