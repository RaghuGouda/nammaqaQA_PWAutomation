
export class AcademyPage{
    /** @param {import('@playwright/test').Page} page */
    constructor(page){
        this.page= page
        this.academyHeading = page.getByRole('heading', { name: 'Multiple Career Paths. One' })
        this.trackCard = page.getByText('Software TestingMaster manual');
        this.enrollLink = page.getByRole('link', { name: 'Enroll in Software Testing →' });
        this.tarckCardHeading= page.getByRole('heading', {
        name: 'Software Testing',
        level: 3
    });
    }

    async verifyacademyHeading(){
        await this.academyHeading.waitFor({state:'visible'})
    }

   async openTrackCard(){
    await this.trackCard.click()
   }

  async actualResponse(){
    return {
        heading:(await this.tarckCardHeading.innerText()),
        enrollLinkText: (await this.enrollLink.innerText())
    }
  }
}
