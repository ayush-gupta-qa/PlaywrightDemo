import {Page, Locator, expect} from '@playwright/test';
export class Buzzpage {

   readonly page : Page
   readonly buzztab: Locator;
   readonly buzzDBLoc: Locator;
   readonly enterpost: Locator;
   readonly post: Locator;
   readonly successMessage: Locator;

   constructor(page : Page)
   {
       this.page=page;
       this.buzztab=page.getByRole('link', { name: 'Buzz'});
       this.buzzDBLoc=page.locator('h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module');
       this.enterpost = page.locator('textarea[placeholder="What\'s on your mind?"]');
       this.post = page.getByRole('button', {name: 'Post',exact: true});
       this.successMessage = page.locator('.oxd-toast-content-text');
   }

   async clickonbuzz() {
      await this.buzztab.click();
   }
   async validatebuzzPageVisibility() {
      await expect(this.buzzDBLoc).toBeVisible({timeout:5000});
   }
   async enternewpost(message: string) {
      await this.page.waitForTimeout(5000);
      await this.enterpost.click();
      await this.enterpost.fill(message);
   }
   async clickonpost() {
      await this.post.click();
      await this.page.waitForTimeout(3000);
   }
   async validatesuccessMessage() {
      await expect(this.buzzDBLoc).toBeVisible({timeout:5000});
   }
}