import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage.js";
import { AcademyPage } from "../pages/AcademyPage.js";
import { SuccessStroriesPage } from "../pages/SuccessStroriesPage.js";

/**
 * @typedef {Object} CustomFixtures
 * @property {HomePage} homePage
 * @property {AcademyPage} academyPage
 * @property {SuccessStroriesPage} successStroriesPage
 */

/**
 * @type {import('@playwright/test').TestType<CustomFixtures,import('@playwright/test').PlaywrightTestOptions & import('@playwright/test').PlaywrightWorkerOptions>}
 */
export const pageObjects = test.extend({
    homePage: async({page},use)=>{ 
       await use(new HomePage(page)) 
    },
    academyPage: async({page},use)=>{
       await use(new AcademyPage(page)) 
    },
    successStroriesPage: async ({page},use)=>{
       await use(new SuccessStroriesPage(page))
    }

})