import { Page, Locator, expect } from "@playwright/test";

export class PIMFixturePage {
  readonly page: Page;
  readonly loader: Locator;
  readonly clickonAdd: Locator;
  readonly employeeFirstName: Locator;
  readonly employeeLastName: Locator;
  readonly saveButton: Locator;
  readonly clickreportto: Locator;
  readonly assignedsupervior: Locator;
  
  readonly nameInput: Locator;
  readonly reportingMethodDropdown: Locator;
  readonly directOption: Locator;
  readonly clickSupervior: Locator;
  readonly employeeListLoc:Locator;
  readonly employeeName: Locator;
  readonly searchButton: Locator;
  readonly EditButton:Locator;

  constructor(page: Page) {
    this.page = page;
    this.loader = page.locator(".oxd-form-loader").first();
    this.clickonAdd = page.getByRole('link', { name: 'Add Employee', exact: true });
    this.employeeFirstName = page.locator("input[name='firstName']");
    this.employeeLastName = page.locator("input[name='lastName']");
    this.saveButton = page.locator("//button[@type='submit']");
    this.clickreportto = page.getByRole('link', { name: 'Report-to' });
    this.assignedsupervior = page.locator("(//button[normalize-space()='Add'])[1]");
   
    this.nameInput = page.getByPlaceholder('Type for hints...');
    this.reportingMethodDropdown = page.locator("//label[contains(., 'Reporting Method')]/ancestor::div[contains(@class, 'oxd-input-group')]//div[contains(@class, 'oxd-select-text-input') or contains(@class, 'oxd-select-text')]").first();
    this.directOption = page.locator("//div[@role='option']//span[text()='Direct']");
    this.clickSupervior = page.locator("//Button[text()=' Save ']");
    this.employeeListLoc=page.locator("//a[text()='Employee List']");
    this.employeeName=page.locator("(//input[@placeholder='Type for hints...'])[1]");
    this.searchButton=page.locator("//button[text()=' Search ']");
    this.EditButton=page.locator('//button[contains(@class,"oxd-table-cell-action-space") and //i[contains(@class,"bi-pencil-fill")]][1]');
    
    
  }

  // Wait for loader to disappear
  async waitForLoader() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.loader.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {
      console.log('Loader not displayed or already hidden');
    });
  }

  // Click Add Employee button
  async clickaddButton() {
    await this.waitForLoader();
    await expect(this.clickonAdd).toBeVisible({ timeout: 10000 });
    await this.clickonAdd.click();
  }

  async enteremployeeFirstName(firstname: string) {
    await expect(this.employeeFirstName).toBeVisible({ timeout: 10000 });
    await this.employeeFirstName.fill(firstname);
  }

  async enteremployeeLastName(lastname: string) {
    await this.employeeLastName.fill(lastname);
  }

  async clickOnsaveButton() {
    await this.saveButton.click();
    await this.waitForLoader();
  }

  async clickOnEmployeeListLoc(){
     await this.employeeListLoc.click();
     await this.page.waitForLoadState('load');
    }
  async enteronEmployeename(employeename:string){
     await this.employeeName.fill(employeename);
     await this.page.waitForLoadState('load');
    }
  async clickOnsearchButton(){
     await this.searchButton.click();
     await this.page.waitForTimeout(5000);
    }
  async clickOnEditButton(){
     await this.EditButton.click();
     await this.page.waitForLoadState('load');
    }
   async clickOnReportTo() {
    await expect(this.clickreportto).toBeVisible({ timeout: 15000 });
    await this.clickreportto.click();
    await this.waitForLoader();
  }

  async ClickAssignSupervisors() {
    await expect(this.assignedsupervior).toBeVisible({ timeout: 10000 });
    await this.assignedsupervior.click();
    await expect(this.reportingMethodDropdown).toBeVisible({ timeout: 10000 });
  }

  async fillSupervisorName(name: string) {
    await expect(this.nameInput).toBeVisible({ timeout: 15000 });
    await this.nameInput.fill(name);
    await this.waitForLoader();
    const suggestion = this.page.locator('.oxd-autocomplete-option').filter({ hasText: name }).first();
    await expect(suggestion).toBeVisible({ timeout: 15000 });
    await suggestion.click();

}

  async selectReportingMethodDirect() {
    await expect(this.reportingMethodDropdown).toBeVisible({ timeout: 10000 });
    await this.reportingMethodDropdown.click();
    await expect(this.directOption).toBeVisible({ timeout: 10000 });
    await this.directOption.click();
  }

 async clickOnSupervior() {
    await this.clickSupervior.click();
    await this.waitForLoader();
  }
}