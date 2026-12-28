import { expect } from "@playwright/test";
import  { pageObjects as test} from "../src/fixtures/pageObjects.fixture.js";

test('visitor can reach success stories throught the community menu',async({homePage,successStroriesPage})=>{
    await homePage.goTowebsiteWithoutPopUp()
    await homePage.openSuccessStoriesLinkFromCommunity()
    await expect(successStroriesPage.header).toHaveText('Stories that inspire')
    expect(await successStroriesPage.getsuccessStroies()).toBeGreaterThan(0)
})