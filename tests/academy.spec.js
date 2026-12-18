// @ts-check
import { test, expect } from '@playwright/test';

import {HomePage} from '../src/pages/HomePage.js'
import { AcademyPage } from '../src/pages/AcademyPage.js';

test('learner can view Software Testing track details on nAcademy', async ({
  page,
}) => {
  // Arrange
  const expected = {
    heading: 'Software Testing',
    enrollLinkText: 'Enroll in Software Testing →',
  };

  const home= new HomePage(page)
  const academy = new AcademyPage(page)


  //ACT
  await page.goto('https://www.nammaqa.com/');
  await home.dismisspopUp()
  await home.openAcademy()

  await academy.verifyacademyHeading()

  await academy.openTrackCard()

  //Assert

expect(await academy.actualResponse()).toEqual(expected)
  
});

