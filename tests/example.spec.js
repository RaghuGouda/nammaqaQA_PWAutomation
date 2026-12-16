// @ts-check
import { test, expect } from '@playwright/test';

test('learner can view Software Testing track details on nAcademy', async ({
  page,
}) => {
  // Arrange
  const expected = {
    heading: 'Software Testing',
    enrollLinkText: 'Enroll in Software Testing →',
  };

  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  const academyLink = nav.getByRole('link', { name: 'nAcademy', exact: true })
  const colseBtn = page.getByRole('button', { name: 'Close' });
  const academyHeading = page.getByRole('heading', { name: 'Multiple Career Paths. One' })
  const trackCard = page.getByText('Software TestingMaster manual');
  const enrollLink = page.getByRole('link', { name: 'Enroll in Software Testing →' });
  const tarckCardHeading= page.getByRole('heading', { level: 3 });

  //ACT
  await page.goto('https://www.nammaqa.com/');
  await colseBtn.click();
  await academyLink.click();
  await academyHeading.waitFor({state:'visible'})

  await trackCard.click();
  await enrollLink.waitFor({state:'visible'})

  //Assert
  const actual= {
    heading: (await tarckCardHeading.innerText()),
    enrollLinkText: (await enrollLink.innerText()),
  }
  expect(actual).toEqual(expected)
  
});

