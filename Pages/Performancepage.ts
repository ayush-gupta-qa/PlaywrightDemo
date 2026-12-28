import { Page, Locator, expect } from "@playwright/test";

export class Performancepage {
    readonly page: Page;
    readonly clickonconfigure: Locator;
    readonly clickonAdd:Locator;
    readonly enterperformanceindicator:Locator;
    readonly jobTitleDropdown:Locator;
    readonly clickOnsaveconfigure:Locator;


    readonly clickonManageReview:Locator;
    readonly memployeename:Locator;
    readonly manageDropdownOption:Locator;
    readonly SupervisorReviewer:Locator;
    readonly SupervisorDropdownOption:Locator;
    readonly reviewPeriodStartDateInput:Locator;
    readonly reviewPeriodEndDateInput:Locator;
    readonly dueDateInput:Locator;
    readonly clickOnSaveButton:Locator;

    readonly searchEmployee:Locator;
    readonly deleteButton:Locator;
    readonly yesDeleteButton:Locator;


    

    constructor(page: Page) {
        this.page = page;
        this.clickonconfigure = page.locator("//span[text()='Configure ']");
        this.clickonAdd=page.locator("//button[text()=' Add ']");
        this.enterperformanceindicator=page.locator("//label[text()='Key Performance Indicator']/following::input[1]");
        this.jobTitleDropdown=page.locator("//label[text()='Job Title']/following::div[contains(@class,'oxd-select-text-input')][1]");
       this.clickOnsaveconfigure=page.locator("//button[text()=' Save ']");

        this.clickonManageReview=page.locator("//span[normalize-space()='Manage Reviews']");
        this.memployeename=page.locator("//label[text()='Employee Name']//following::input[1]");
        this.manageDropdownOption=page.locator("(//div[@role='option'])[1]");
        this.SupervisorReviewer = page.locator("//label[text()='Supervisor Reviewer']//following::input[1]");
        this.SupervisorDropdownOption = page.locator("(//div[@role='option'])[1]");
        this.reviewPeriodStartDateInput = page.locator('.oxd-input-group').filter({ hasText: 'Review Period Start Date' }).locator('input'); // Anchor to the specific input group containing the label
        this.reviewPeriodEndDateInput = page.locator('.oxd-input-group').filter({ hasText: 'Review Period End Date' }).locator('input'); // Bonus: Same pattern for End Date
        this.dueDateInput = page.locator("//label[text()='Due Date']//following::input[1]");
        this.clickOnSaveButton = page.locator("//button[text()=' Activate ']");
        this.searchEmployee=page.locator("//button[text()=' Search ']");
        this.deleteButton = page.locator('button:has(i.bi-trash)').first();
        this.yesDeleteButton = page.locator('//button[normalize-space(.)="Yes, Delete"]');
    
    }
        async clickOnConfigure(){
        await this.clickonconfigure.click();
         const clickkpis=this.page.locator("//a[text()='KPIs']");
         await clickkpis.click();
          await this.page.waitForLoadState('networkidle');
    }
    async clickOnAdd(){
        await this.clickonAdd.click();
    }
    async enterPerformanceIndicator(number:string){
        await this.enterperformanceindicator.fill(number);
    }
    async selectJobtitle(jobTitle:string){
       await this.jobTitleDropdown.waitFor({ state: 'visible', timeout: 10000 });
        await this.jobTitleDropdown.click();
        await this.page.getByRole('option',{name:jobTitle,exact:true}).click();
    }
    async clickSaveConfigure(){
        await this.clickOnsaveconfigure.click();
    }





    async clickOnManageReview(){
        await this.clickonManageReview.click();
        const clickonmanagereview=this.page.locator("//a[text()='Manage Reviews']");
        await clickonmanagereview.click();
        await this.page.waitForLoadState('networkidle');
    }
    async ManageEmpolyeeName(){
         await this.memployeename.fill('Megha');
     await this.page.waitForTimeout(5000);
     await this.manageDropdownOption.click();
     //await this.page.waitForLoadState('load');
     //await this.page.waitForLoadState('networkidle'); 
    }
    async selectSupervisorReviewer(supervisorName: string) {
  await this.SupervisorReviewer.fill(supervisorName);
  await this.page.waitForTimeout(5000);
  await this.SupervisorDropdownOption.click();
}
    async enterReviewPeriodStartDate(date: string) {
    await this.reviewPeriodStartDateInput.click();
    await this.reviewPeriodStartDateInput.fill(date);
    // Pressing Tab or Escape closes the calendar dropdown so it doesn't block other fields
    await this.reviewPeriodStartDateInput.press('Tab');
  }
  async enterReviewPeriodEndDate(date: string) {
    await this.reviewPeriodEndDateInput.click();
    await this.reviewPeriodEndDateInput.fill(date);
    // Pressing Tab or Escape closes the calendar dropdown so it doesn't block other fields
    await this.reviewPeriodEndDateInput.press('Tab');
  }
  async enterDueDate(date: string) {
    await this.dueDateInput.click();
    await this.dueDateInput.fill(date);
    await this.dueDateInput.press('Tab');
  }
  async clickSaveButton(){
    await this.clickOnSaveButton.click();
    await this.page.waitForLoadState('networkidle');
  }
  
  async SeacrchOnClick(){
   await this.searchEmployee.click();
   await this.page.waitForLoadState('networkidle');
  } 
  async DeleteOnButton(){
      await this.deleteButton.click();
      await this.yesDeleteButton.click();
  }  
}