
import {test, expect} from '@playwright/test'

test("Handling LoginPage Funcionality", async function ({page}){

//browser launch
await page.goto('https://saucedemo.com')

//TITLE & URL
let pageTitle = await page.title()
console.log("Page Title:", pageTitle)

console.log(await page.url())

//ASSERTION
await expect(page). toHaveTitle('Swag Labs')
await expect(page). toHaveURL('https://saucedemo.com/')


//Login
await page.locator ('[id="user-name"]').fill('standard_user')

await page.locator ('#password').fill ('secret_sauce') 

await expect(page.locator('id=login-button')).toBeVisible()

await page.locator('id=login-button').click()

//APPROACH - 2

if(await page.locator('id=login-button').isVisible()){
await page.locator('id=login-button').click()
}

await page.waitForTimeout(2000)


//MULTIPLE WEB ELEMENTS

let links = await page.$$('a')

for(const element of links)
{
    let text = await element.textContent()
    console.log(text.trim())

}

console.log('Products List....\n')

let productList = await page.$$('//div@id="tbodyid")




})

