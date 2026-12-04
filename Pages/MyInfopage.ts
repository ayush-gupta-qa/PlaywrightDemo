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
   readonly savebutton: Locator;
   readonly successmessage: Locator;

   readonly contactdetails: Locator;
   readonly street1: Locator;
   readonly city: Locator;
   readonly state: Locator;
   readonly zipcode: Locator;
   readonly country: Locator;
   readonly saveButton: Locator;
   readonly addAttachmentButton: Locator;
   readonly chooseFile: Locator;
   readonly saveAttachmentButton: Locator;
   readonly editbutton: Locator;
   readonly comment: Locator;
   readonly savecommentbutton: Locator;
   readonly downloadbutton: Locator;
   readonly deletebutton: Locator;
   readonly yesdeletebutton: Locator;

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
       this.savebutton=page.getByRole('button',{name:' Save '}).nth(0);
       this.successmessage=page.locator('.oxd-toast-content-text');

       this.contactdetails=page.getByRole('link', {name:'Contact Details'});
       this.street1=page.locator("(//label[text()='Street 1']/../following-sibling::div/input)[1]");
       this.city=page.locator("(//label[text()='City']/../following-sibling::div/input)[1]");
       this.state=page.locator("(//label[text()='State/Province']/../following-sibling::div/input)[1]");
       this.zipcode=page.locator("(//label[text()='Zip/Postal Code']/../following-sibling::div/input)[1]");
       this.country = page.locator('.oxd-select-text');
       this.saveButton=page.getByRole('button', {name:' Save '}).nth(0);
       this.addAttachmentButton=page.getByRole('button', {name: ' Add ' });
       this.chooseFile = page.locator('input[type="file"]');
       this.saveAttachmentButton = page.getByRole('button',{name: 'Save'}).nth(1);
       this.editbutton=page.locator('button:has(.oxd-icon.bi-pencil-fill)');
       this.comment=page.locator('textarea[placeholder="Type comment here"]');
       this.savecommentbutton=page.getByRole('button', {name: ' Save '}).nth(1);
       this.downloadbutton=page.locator('button:has(.oxd-icon.bi-download)');
       this.deletebutton=page.locator('button:has(.oxd-icon.bi-trash)');
       this.yesdeletebutton=page.getByRole('button', {name: ' Yes, Delete '});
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
   async clickonsavebutton() {
      await this.savebutton.click();
      await this.page.waitForTimeout(5000);
   }
   async validatesuccessmessageVisibility() {
      await expect(this.myinfoDBLoc).toBeVisible({timeout:5000});
   }

   async clickoncontactdetails() {
      await this.contactdetails.click();
      await this.page.waitForLoadState('domcontentloaded');
   }
   async enterstreet1(street1: string) {
      await this.street1.fill(street1);
   }
   async entercity(city: string) {
      await this.city.fill(city);
   }
   async enterstate(state: string) {
      await this.state.fill(state);
   }
   async enterzipcode(zipcode: string) {
      await this.zipcode.fill(zipcode);
   }
   async clickoncountry() {
      await this.country.click();
      await this.page.getByText('India', { exact: true }).click();
      await this.page.waitForLoadState('domcontentloaded');
   }
   async clickonsaveButton() {
      await this.saveButton.click();
      await this.page.waitForTimeout(5000);
   }
   async uploadAttachment() {
      await this.addAttachmentButton.click();
      await this.chooseFile.setInputFiles('Test-Data/demo.png');
      await this.saveAttachmentButton.click();
      await this.page.waitForTimeout(5000);
  }
  async clickoneditbutton() {
    await this.editbutton.click();
  }
  async entercomment(comment: string) {
    await this.comment.scrollIntoViewIfNeeded();
    await this.comment.click();
    await this.comment.fill(comment);
    await this.page.waitForTimeout(5000);
   }
   async clickonsavecommentbutton() {
      await this.savecommentbutton.click();
      await this.page.waitForTimeout(5000);
   }
   async clickondownloadbutton() {
      const downloadPromise = this.page.waitForEvent('download');
      await this.downloadbutton.click();
      const download = await downloadPromise;
      console.log('Downloaded file:', download.suggestedFilename());
      await download.saveAs('C:/Users/JSC/Downloads/' + download.suggestedFilename());
      console.log('Attachment saved successfully');
   }
   async clickondeletebutton() {
      await this.deletebutton.click();
   }
   async clickonyesdeletebutton() {
      await this.yesdeletebutton.click();
      await this.page.waitForTimeout(5000);
   }
}