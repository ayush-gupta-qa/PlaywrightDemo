import { Page, Locator, expect } from "@playwright/test";

export class Performancepage {
    readonly page: Page;
    readonly clickonconfigure: Locator;
    readonly clickonAdd:Locator;
    readonly enterperformanceindicator:Locator;
    readonly jobTitleDropdown:Locator;
    readonly clickOnsaveconfigure:Locator;

    //readonly clickonManageReview:Locator;

    

    constructor(page: Page) {
        this.page = page;
        this.clickonconfigure = page.locator("//span[text()='Configure ']");
        this.clickonAdd=page.locator("//button[text()=' Add ']");
        this.enterperformanceindicator=page.locator("//label[text()='Key Performance Indicator']/following::input[1]");
        this.jobTitleDropdown=page.locator("//label[text()='Job Title']/following::div[contains(@class,'oxd-select-text-input')][1]");
       this.clickOnsaveconfigure=page.locator("//button[text()=' Save ']");

       //this.clickonManageReview=page.locator("//span[normalize-space()='Manage Reviews']");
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
   /* async clickOnManageReview(){
        await this.clickonManageReview.click();
    }*/
}
