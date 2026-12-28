import { test,expect } from '../Fixtures/customFixtures';
import * as allure from 'allure-js-commons';
//import { PIMpage } from '../Pages/PIMpage';
//import { crudPIMpage } from '../Pages/crudPIMpage';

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
      
      test('2 Add Employee',async({leftPanelPage,pimFixture})=>{
        await test.step('Navigate to PIM Module', async () => {
                    await leftPanelPage.clickOnPIM();
                });
         await test.step('Click on Add button', async () => {
                      await pimFixture.clickaddButton();
                    });
        await test.step('Enter First Name',async()=>{
            await pimFixture.enteremployeeFirstName('Megha');
        });
        await test.step('Enter Last Name',async()=>{
            await pimFixture.enteremployeeLastName('Lonare');
        });
        await test.step('Click on Save Button',async()=>{
            await pimFixture.clickOnsaveButton();
        });
        
        
        await test.step('click on Employee list',async()=>{
            await pimFixture.clickOnEmployeeListLoc();
        });
        await test.step('Enter Employee Name',async()=>{
            await pimFixture.enteronEmployeename('Megha Lonare');
        });
         await test.step('Enter Employee Name',async()=>{
            await pimFixture.clickOnsearchButton();
        });
        await test.step('Edit Employee',async()=>{
             await pimFixture.clickOnEditButton();
        });
        await test.step('click on Report-to',async()=>{
            await pimFixture.clickOnReportTo();
        });
        await test.step('Assign Supervior',async()=>{
            await pimFixture.ClickAssignSupervisors();
        });
        await test.step('Supervisor Name',async()=>{
            await pimFixture.fillSupervisorName('Probe  Job030737');
        });
        await test.step('Reporting Method',async()=>{
            await pimFixture.selectReportingMethodDirect();
        });
        await test.step('Click on save',async()=>{
            await pimFixture.clickOnSupervior();
        });
    
    });
        test('3 Manage Review',async({leftPanelPage,performancepage})=>{
                await test.step('Navigate to Performance Module', async () => {
                    await leftPanelPage.clickOnPerformance();
                });

                await test.step('click on Manage Review',async()=>{
                    await performancepage.clickOnManageReview();
                });
                
                await test.step('Click On Add',async()=>{
                    await performancepage.clickOnAdd();
                    });

                await test.step('Enter Mangage review Employee Nmae',async()=>{
                    await performancepage.ManageEmpolyeeName();
                });

                   await test.step('click on supervisor reviews',async()=>{
                    await performancepage.selectSupervisorReviewer('Probe  Job030737');
                })

                await test.step('should set Review Period Start Date', async () => {
                 const targetDate = '2026-28-12';            // Navigate to your Performance Review page first...
                  await performancepage.enterReviewPeriodStartDate(targetDate);    // Watch the placeholder format in OrangeHRM: yyyy-dd-mm (e.g., 2026-11-12 for Dec 11, 2026)
  
                    // Verify the value was entered properly
                    await expect(performancepage.reviewPeriodStartDateInput).toHaveValue(targetDate);
                });
                await test.step('Should set Review Period End Date', async () => {
                const targetDate = '2026-30-12';            // Navigate to your Performance Review page first...
                await performancepage.enterReviewPeriodEndDate(targetDate);    // Watch the placeholder format in OrangeHRM: yyyy-dd-mm (e.g., 2026-11-12 for Dec 11, 2026)
  
                    // Verify the value was entered properly
                await expect(performancepage.reviewPeriodEndDateInput).toHaveValue(targetDate);
                });
                await test.step('should set Due Date',async()=>{
                    await performancepage.enterDueDate('2026-31-12');
                });
                await test.step('Click On Activate Button',async()=>{
                await performancepage.clickSaveButton();
                });
      });
test('4 Manage Search',async({leftPanelPage,performancepage})=>{
    await test.step('Navigate to Performance Module', async () => {
        await leftPanelPage.clickOnPerformance();
   });

    await test.step('click on Manage Review',async()=>{
        await performancepage.clickOnManageReview();
    });
    await test.step('Enter Mangage review Employee Nmae',async()=>{
        await performancepage.ManageEmpolyeeName();
    });
    await test.step('click on delete',async()=>{
        await performancepage.DeleteOnButton();
    })


});

      
});