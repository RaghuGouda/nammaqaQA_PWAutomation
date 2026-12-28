export class SuccessStroriesPage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page
        this.header= page.getByRole('heading', { name: 'Stories that inspire',level:2})
        this.successStroies= page.locator('div.flex.flex-col.rounded-lg')

    }
    async getsuccessStroies(){
        await this.successStroies.first().waitFor({state:'visible',timeout:3000})
        return await this.successStroies.count()
    }
}