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

   readonly EmergencyContact: Locator;
   readonly addbutton: Locator;
   readonly name: Locator;
   readonly relationship: Locator;
   readonly homeTelephone: Locator;
   readonly saveEmergencyContactButton: Locator;
   readonly editEmergencyContactButton: Locator;
   readonly mobile: Locator;
   readonly savebuttonEmergencyContact: Locator;
   readonly deleteEmergencyContactButton: Locator;
   readonly yesdeleteEmergencyContactButton: Locator;

   readonly dependents: Locator;
   readonly addbuttondependents: Locator;
   readonly namedependents: Locator;
   readonly Relationship: Locator;
   readonly selectrelationship: Locator;
   readonly savebuttondependents: Locator;
   readonly editbuttondependents: Locator;
   readonly dateofbirth: Locator;
   readonly selectdateofbirth: Locator;
   readonly saveButtondependents: Locator;
   readonly deleteButtondependents: Locator;
   readonly yesdeleteButtondependents: Locator;

   readonly immigration: Locator;
   readonly addbuttonimmigration: Locator;
   readonly number: Locator;
   readonly savebuttonimmigration: Locator;
   readonly editbuttonimmigration: Locator;
   readonly issueby: Locator;
   readonly saveButtonimmigration: Locator;
   readonly deleteButtonimmigration: Locator;
   readonly yesdeleteButtonimmigration: Locator;

   readonly Qualifications: Locator;
   readonly addbuttonQualifications: Locator;
   readonly company: Locator;
   readonly jobtitle: Locator;
   readonly savebuttonQualifications: Locator;
   readonly editbuttonQualifications: Locator;
   readonly commentQualifications: Locator;
   readonly savecommentbuttonQualifications: Locator;
   readonly deletebuttonQualifications: Locator;
   readonly yesdeletebuttonQualifications: Locator;
   readonly Memberships: Locator;
   readonly addbuttonmemberships: Locator;
   readonly membership: Locator;
   readonly selectmembership: Locator;
   readonly savebuttonmemberships: Locator;
   readonly editbuttonmemberships: Locator;
   readonly subscriptionamount: Locator;
   readonly SaveButtonmemberships: Locator;
   readonly deletebuttonmemberships: Locator;
   readonly yesdeletebuttonmemberships: Locator;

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

       this.EmergencyContact=page.getByRole('link', {name:'Emergency Contacts'});
       this.addbutton=page.getByRole('button', {name: ' Add '}).nth(0);
       this.name=page.locator("(//label[text()='Name']/../following-sibling::div/input)[1]");
       this.relationship=page.locator("(//label[text()='Relationship']/../following-sibling::div/input)[1]");
       this.homeTelephone=page.locator("(//label[text()='Home Telephone']/../following-sibling::div/input)[1]");
       this.saveEmergencyContactButton=page.getByRole('button', {name: ' Save '}).nth(0);
       this.editEmergencyContactButton=page.locator('button:has(.oxd-icon.bi-pencil-fill)');
       this.mobile=page.locator("(//label[text()='Mobile']/../following-sibling::div/input)[1]");
       this.savebuttonEmergencyContact=page.getByRole('button', {name: ' Save '}).nth(0);
       this.deleteEmergencyContactButton=page.locator('button:has(.oxd-icon.bi-trash)');
       this.yesdeleteEmergencyContactButton=page.getByRole('button', {name: ' Yes, Delete '});

       this.dependents=page.getByRole('link', {name:'Dependents'});
       this.addbuttondependents=page.getByRole('button', {name: ' Add '}).nth(0);
       this.namedependents=page.locator("(//label[text()='Name']/../following-sibling::div/input)[1]");
       this.Relationship=page.locator("(//label[text()='Relationship']/../following-sibling::div/div)[1]");
       this.selectrelationship=page.getByRole('option', {name: 'Child',exact: true});
       this.savebuttondependents=page.getByRole('button', {name: 'Save',exact: true});
       this.editbuttondependents=page.locator('button:has(.oxd-icon.bi-pencil-fill)');
       this.dateofbirth=page.locator("(//label[text()='Date of Birth']/../following-sibling::div/div)[1]");
       this.selectdateofbirth=page.locator("//div[@class='oxd-calendar-date' and text()='10']");
       this.saveButtondependents=page.getByRole('button', {name: ' Save '}).nth(0);
       this.deleteButtondependents=page.locator('button:has(.oxd-icon.bi-trash)');
       this.yesdeleteButtondependents=page.getByRole('button', {name: ' Yes, Delete '});

       this.immigration=page.getByRole('link', {name:'Immigration'});
       this.addbuttonimmigration=page.getByRole('button', {name: ' Add '}).nth(0);
       this.number=page.locator("(//label[text()='Number']/../following-sibling::div/input)[1]");
       this.savebuttonimmigration=page.getByRole('button', {name: 'Save',exact: true});
       this.editbuttonimmigration=page.locator('button:has(.oxd-icon.bi-pencil-fill)').nth(0);
       this.issueby=page.locator('.oxd-select-text');
       this.saveButtonimmigration=page.getByRole('button', {name: ' Save '}).nth(0);
       this.deleteButtonimmigration=page.locator('button:has(.oxd-icon.bi-trash)').nth(0);
       this.yesdeleteButtonimmigration=page.getByRole('button', {name: ' Yes, Delete '});

       this.Qualifications=page.getByRole('link', {name:'Qualifications'});
       this.addbuttonQualifications=page.getByRole('button', {name: ' Add '}).nth(0);
       this.company=page.locator("(//label[text()='Company']/../following-sibling::div/input)[1]");
       this.jobtitle=page.locator("(//label[text()='Job Title']/../following-sibling::div/input)[1]");
       this.savebuttonQualifications=page.getByRole('button', {name: 'Save',exact: true});
       this.editbuttonQualifications=page.locator('button:has(.oxd-icon.bi-pencil-fill)').nth(0);
       this.commentQualifications=page.locator("(//label[text()='Comment']/../following-sibling::div/textarea)[1]");
       this.savecommentbuttonQualifications=page.getByRole('button', {name: 'Save',exact: true});
       this.deletebuttonQualifications=page.locator('button:has(.oxd-icon.bi-trash)').nth(0);
       this.yesdeletebuttonQualifications=page.getByRole('button', {name: ' Yes, Delete '});

       this.Memberships=page.getByRole('link', {name:'Memberships'});
       this.addbuttonmemberships=page.getByRole('button', {name: ' Add '}).nth(0);
       this.membership=page.locator("(//label[text()='Membership']/../following-sibling::div/div)[1]");
       this.selectmembership=page.getByRole('option', {name: 'ACCA',exact: true});
       this.savebuttonmemberships=page.getByRole('button', {name: 'Save',exact: true});
       this.editbuttonmemberships=page.locator('button:has(.oxd-icon.bi-pencil-fill)').nth(0);
       this.subscriptionamount=page.locator("(//label[text()='Subscription Amount']/../following-sibling::div/input)[1]");
       this.SaveButtonmemberships=page.getByRole('button', {name: 'Save',exact: true});
       this.deletebuttonmemberships=page.locator('button:has(.oxd-icon.bi-trash)').nth(0);
       this.yesdeletebuttonmemberships=page.getByRole('button', {name: ' Yes, Delete '});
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
   async clickonEmergencyContact() {
      await this.EmergencyContact.click();
   }
   async clickonaddbutton() {
      await this.addbutton.click();
   }
   async entername(name: string) {
      await this.name.fill(name);
   }
   async enterrelationship(relationship: string) {
      await this.relationship.fill(relationship);
   }
   async enterhomeTelephone(homeTelephone: string) {
      await this.homeTelephone.fill(homeTelephone);
   }
   async clickonsaveEmergencyContactButton() {
      await this.saveEmergencyContactButton.click();
      await this.page.waitForTimeout(5000);
   }
   async clickoneditEmergencyContactButton() {
      await this.editEmergencyContactButton.click();
   }
   async entermobile(mobile: string) {
      await this.mobile.fill(mobile);
   }
   async clickonsavebuttonEmergencyContact() {
      await this.savebuttonEmergencyContact.click();
      await this.page.waitForTimeout(5000);
   }
   async clickondeleteEmergencyContactButton() {
      await this.deleteEmergencyContactButton.click();
   }
   async clickonyesdeleteEmergencyContactButton() {
      await this.yesdeleteEmergencyContactButton.click();
      await this.page.waitForTimeout(5000);
   }
   async clickondependents() {
      await this.dependents.click();
   }
   async clickonaddbuttondependents() {
      await this.addbuttondependents.click();
   }
   async enternamedependents(namedependents: string) {
      await this.namedependents.fill(namedependents);
   }
   async clickonrelationship() {
      await this.Relationship.click();
      await this.selectrelationship.click();
   }
   async clickonsavebuttondependents() {
      await this.savebuttondependents.click();
      await this.page.waitForTimeout(5000);
   }
   async clickoneditbuttondependents() {
      await this.editbuttondependents.click();
   }
   async clickondateofbirth() {
      await this.dateofbirth.click();
      await this.selectdateofbirth.click();
   }
   async clickonsaveButtondependents() {
      await this.saveButtondependents.click();
      await this.page.waitForTimeout(5000);
   }
   async clickondeletebuttondependents() {
      await this.deleteButtondependents.click();
   }
   async clickonyesdeletebuttondependents() {
      await this.yesdeleteButtondependents.click();
      await this.page.waitForTimeout(5000);
   }
   async clickonimmigration() {
      await this.immigration.click();
   }
   async clickonaddbuttonimmigration() {
      await this.addbuttonimmigration.click();
   }
   async enternumber(number: string) {
      await this.number.fill(number);
   }
   async clickonsavebuttonimmigration() {
      await this.savebuttonimmigration.click();
      await this.page.waitForTimeout(5000);
   }
   async clickoneditbuttonimmigration() {
      await this.editbuttonimmigration.click();
   }
   async clickonselectcountry() {
      await this.issueby.click();
      await this.page.getByText('India', { exact: true }).click();
      await this.page.waitForLoadState('domcontentloaded');
   }
   async clickonsaveButtonimmigration() {
      await this.saveButtonimmigration.click();
      await this.page.waitForTimeout(5000);
   }
   async clickondeleteButtonimmigration() {
      await this.deleteButtonimmigration.click();
   }
   async clickonyesdeleteButtonimmigration() {
      await this.yesdeleteButtonimmigration.click();
      await this.page.waitForTimeout(5000);
   }
   async clickonQualifications() {
      await this.Qualifications.click();
   }
   async clickonaddbuttonQualifications() {
      await this.addbuttonQualifications.click();
   }
   async entercompany(company: string) {
      await this.company.fill(company);
   }
   async enterjobtitle(jobtitle: string) {
      await this.jobtitle.fill(jobtitle);
   }
   async clickonsavebuttonQualifications() {
      await this.savebuttonQualifications.click();
      await this.page.waitForTimeout(5000);
   }
   async clickoneditbuttonQualifications() {
      await this.editbuttonQualifications.click();
   }
   async entercommentQualifications(commentQualifications: string) {
      await this.page.waitForTimeout(5000);
      await this.commentQualifications.click();
      await this.commentQualifications.fill(commentQualifications);
      await this.page.waitForTimeout(5000);
   }
   async clickonsavecommentbuttonQualifications() {
      await this.savecommentbuttonQualifications.click();
      await this.page.waitForTimeout(5000);
   }
   async clickondeletebuttonQualifications() {
      await this.deletebuttonQualifications.click();
   }
   async clickonyesdeletebuttonQualifications() {
      await this.yesdeletebuttonQualifications.click();
      await this.page.waitForTimeout(5000);
   }
   async clickonMemberships() {
      await this.Memberships.click();
   }
   async clickonaddbuttonmemberships() {
      await this.addbuttonmemberships.click();
   }
   async clickonmembership() {
      await this.membership.click();
   }
   async clickonselectmembership() {
      await this.selectmembership.click();
   }
   async clickonsavebuttonmemberships() {
      await this.savebuttonmemberships.click();
      await this.page.waitForTimeout(5000);
   }
   async clickoneditbuttonmemberships() {
      await this.editbuttonmemberships.click();
      await this.page.waitForTimeout(5000);
   }
   async entersubcriptionamount(subscriptionamount: string) {
      await this.subscriptionamount.fill(subscriptionamount);
      await this.page.waitForTimeout(5000);
   }
   async clickonSaveButtonmemberships() {
      await this.SaveButtonmemberships.click();
   }
   async clickondeletebuttonmemberships() {
      await this.deletebuttonmemberships.click();
   }
   async clickonyesdeletebuttonmemberships() {
      await this.yesdeletebuttonmemberships.click();
      await this.page.waitForTimeout(5000);
   }
}