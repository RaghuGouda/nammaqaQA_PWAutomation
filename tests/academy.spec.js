import { expect } from '@playwright/test';
import { pageObjects as test } from "../src/fixtures/pageObjects.fixture.js";
import academyData from "../testdata/academyData.json" with {type:'json'};


test('learner can view Software Testing track details on nAcademy', async ({
  page,homePage,academyPage,
}) => {
  //ACT
  await page.goto('https://www.nammaqa.com/');
  await homePage.dismisspopUp()
  await homePage.openAcademy()

  await academyPage.verifyacademyHeading()

  await academyPage.openTrackCard()

  //Assert

  expect(await academyPage.actualResponse()).toEqual(academyData.track_card)
  
});

