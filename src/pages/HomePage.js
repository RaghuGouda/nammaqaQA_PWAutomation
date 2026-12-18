
class HomePage{
    constructor(page){
        this.page= page
          this.nav = page.getByRole('navigation', { name: 'Main navigation' });
          this.academyLink = this.nav.getByRole('link', { name: 'nAcademy', exact: true })
          this.close = page.locator('div.fixed.inset-0.z-50').getByRole('button', { name: 'Close' });
    }

    async dismisspopUp(){
    await this.close.waitFor({state:'visible',timeout:2000,})
    await this.close.click()
    }

    async openAcademy(){
        await this.academyLink.click()
    }
}
module.exports = {HomePage}