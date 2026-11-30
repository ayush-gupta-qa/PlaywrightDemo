import {Page, Locator, expect} from '@playwright/test';
export class MyInfopage {

   readonly page : Page
   readonly myinfotab: Locator;
   readonly myinfoDBLoc: Locator;
   readonly firstname: Locator;
   readonly middlename: Locator;
   readonly lastname: Locator;
   readonly employeeId: Locator;
   readonly licenseExpiryDate: Locator;
   readonly month: Locator;
   readonly selectmonth: Locator;
   // readonly year: Locator;
   // readonly selectyear: Locator;
   // //readonly selectdate: Locator;
   readonly savebutton: Locator;
   readonly successmessage: Locator;

   constructor(page : Page)
   {
       this.page=page;
       this.myinfotab=page.getByRole('link', { name: 'My Info'});
       this.myinfoDBLoc=page.getByRole('heading', { name: 'PIM' });
       this.firstname = page.getByPlaceholder('First Name');
       this.middlename = page.getByPlaceholder('Middle Name');
       this.lastname = page.getByPlaceholder('Last Name');
       this.employeeId=page.locator("(//label[text()='Employee Id']/../following-sibling::div/input)[1]");
       this.licenseExpiryDate=page.locator("(//label[text()='License Expiry Date']/following::input['oxd-input oxd-input--active'])[1]");
       this.month=page.locator('.oxd-text.oxd-text--p').nth(0);
       this.selectmonth=page.getByRole('listitem').nth(10);
      //  this.year=page.locator('.oxd-calendar-selector-year');
      //  this.selectyear=page.getByRole('listitem',{name:'2026'});
      //  //this.selectdate=page.getByText('29', { exact: true });
       this.savebutton=page.getByRole('button', { name: ' Save ' }).nth(0);
       this.successmessage=page.locator('.oxd-toast-content-text');
   }

   async clickonmyinfo() {
      await this.myinfotab.click();
   }
   async validatemyinfoPageVisibility() {
      await expect(this.myinfoDBLoc).toBeVisible({timeout:5000});
   }
   async enterFirstName(firstname: string) {
      await this.firstname.fill(firstname);

    }
   async entermiddlename(middlename: string) {
      await this.middlename.fill(middlename);
    }
   async enterlastname(lastname: string) {
      await this.lastname.fill(lastname);
    }
   async enteremployeeId(employeeId: string) {
      await this.employeeId.fill(employeeId);
    }
   // async selectlicenseExpiryDate() {
   //    await this.licenseExpiryDate.click();
   //    await this.page.waitForTimeout(5000);
   //  }
   // async Selectmonth() {
   //    await this.month.click();
   //    await this.page.waitForTimeout(5000);
   //    await this.selectmonth.click();
   //    await this.page.waitForTimeout(5000);
   //  }
   // async Selectyear() {
   //    await this.year.click();
   //    await this.page.waitForTimeout(5000);
   //    await this.selectyear.click();
   //    await this.page.waitForTimeout(5000);
   //  }
   // async Selectdate() {
   //    await this.selectdate.click();
   //    await this.page.waitForTimeout(5000);
   // }  
   async clickonsavebutton() {
      await this.savebutton.click();
      await this.page.waitForTimeout(5000);
   }
   async validatesuccessmessageVisibility() {
      await expect(this.myinfoDBLoc).toBeVisible({timeout:5000});
   }
}