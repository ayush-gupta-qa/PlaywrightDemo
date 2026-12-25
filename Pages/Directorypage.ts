import {Page, Locator, expect} from '@playwright/test';
export class Directorypage {

   readonly page : Page
   readonly directorytab: Locator;
   readonly directoryDBLoc: Locator;
   readonly employeeName: Locator;
   readonly selectemployeeName: Locator;
   readonly searchbutton: Locator;

   constructor(page : Page)
   {
       this.page=page;
       this.directorytab=page.getByRole('link', { name: 'Directory'});
       this.directoryDBLoc=page.locator('h5.oxd-table-filter-title');
       this.employeeName = page.locator("(//input[@placeholder='Type for hints...'])[1]");
       this.selectemployeeName = page.locator("(//div[@role='option'])[1]");
       this.searchbutton = page.getByRole('button', { name: 'Search' });
   }

   async clickondirectory() {
      await this.directorytab.click();
   }
   async validatedirectoryPageVisibility() {
      await expect(this.directoryDBLoc).toBeVisible({timeout:5000});
   }
   async enteremployeeName(firstname: string) {
      await this.employeeName.fill(firstname);
      await this.page.waitForTimeout(5000);
      await this.selectemployeeName.click();
    }
   async clickonsearchbutton() {
      await this.searchbutton.click();
      await this.page.waitForTimeout(5000);
    }
}    