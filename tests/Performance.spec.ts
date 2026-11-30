import { test } from '../Fixtures/customFixtures';
import * as allure from 'allure-js-commons';

test.describe.serial('Performance Module', () => {
      test.setTimeout(120000);

      test('1 Add Performance',async({leftPanelPage,performancepage})=>{
          // Allure metadata
            await allure.epic('Employee Management');
            await allure.feature('Performance');
            await allure.story('Performance Module CRUD Operations');
            await allure.severity('Critical');
            await allure.owner('Megha Lonare');
        
                await test.step('Navigate to Performance Module', async () => {
                    await leftPanelPage.clickOnPerformance();
                });
                await test.step('Click on Configure', async () => {
                      await performancepage.clickOnConfigure();
                    });
                await test.step('Click On Add',async()=>{
                    await performancepage.clickOnAdd();
                    });
                await test.step('Enter Performance Indicator',async()=>{
                    await performancepage.enterPerformanceIndicator('2001');
                    });
                await test.step('c',async()=>{
                    await performancepage.selectJobtitle('Account Assistant');
                    });
                await test.step('click save Button',async()=>{
                    await performancepage.clickSaveConfigure();
                    });
      });
      
      /*test('2 Manage Review',async({leftPanelPage,performancepage})=>{
                await test.step('click on Manage Review',async()=>{
                    await performancepage.clickOnManageReview();
                })



      });*/
});