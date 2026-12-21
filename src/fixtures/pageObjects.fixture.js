import { test } from "@playwright/test";
import { HomePage } from "../pages/HomePage.js";
import { AcademyPage } from "../pages/AcademyPage.js";



export const pageObjects = test.extend({
    homePage: async({page},use)=>{
       await use(new HomePage(page)) 
    },
    academyPage: async({page},use)=>{
       await use(new AcademyPage(page)) 
    }
})