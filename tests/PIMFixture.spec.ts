import { test,expect } from '../Fixtures/customFixtures';
import * as allure from 'allure-js-commons';
test.describe.serial('PIM Module', () => {
      test.setTimeout(120000);

      test('1 PIM MODULE',async({leftPanelPage,pimFixture})=>{
          // Allure metadata
            await allure.epic('Employee Management');
            await allure.feature('Performance');
            await allure.story('Performance Module CRUD Operations');
            await allure.severity('Critical');
            await allure.owner('Megha Lonare');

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
            await pimFixture.fillSupervisorName('James Anderson');
        });
        await test.step('Reporting Method',async()=>{
            await pimFixture.selectReportingMethodDirect();
        });
        await test.step('Click on save',async()=>{
            await pimFixture.clickOnSupervior();
        });
        await test.step('',async()=>{
            
        })
      })
    });