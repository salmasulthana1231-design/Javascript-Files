import { test,expect} from "@playwright/test"


test("Handling Frames",async function ({page}){

//browser launch
await page.goto('https://ui.vision/demo/webtest/frames/')

//Frames Count
let framesCount = await page.frames()
console.log(await framesCount.length)

//APPROACH - 1
let frame1 = await page.frame({url : "https://ui.vision/demo/webtest/frames"}
await frame1.locator('[name="mytext1').fill('Javascript')
await page.waitForTimeout(3000)

//APPROACH-2
await page.frameLocator('[src="frame2.html"]').locator('[type="text"]').fill('playwright')
await page.waitForTimeout(3000)


})




test.only("Handling Child Frame",async ({page})=>{
    //browser launch
    await page.goto('https://ui.vision/demo/webtest/frames/')

    //Approach 1
    let frame3 = await page.frame({url : "https://ui.vision/demo/webtest/frames/frame_1.html"})
    

}
)