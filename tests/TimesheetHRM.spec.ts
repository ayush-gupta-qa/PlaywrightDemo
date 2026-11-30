import { test, expect } from '../Fixtures/customFixtures';
import * as allure from 'allure-js-commons';

test.describe('Timesheet module', () => {
    test.setTimeout(120000);

    test('Verify Timesheet operations', async ({ page, leftPanelPage, timesheetpage }) => {
        // Allure metadata
        await allure.epic('Employee Management');
        await allure.feature('TIME');
        await allure.story('Verify Timesheet Operations');
        await allure.severity('critical');
        await allure.owner('Megha Lonare');

        // STEP 1 - Navigate to HRM
        await test.step('Step 1 - Navigate to HRM login page', async () => {
            await page.goto(
                'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
            );
            await page.waitForLoadState('domcontentloaded');
            console.log('HRM application opened successfully');
        });

        // STEP 2 - Open Timesheet
        await test.step('Step 2 - Click on Time module', async () => {
            await leftPanelPage.clickOnTime();
            console.log('Time module clicked successfully');
        });

        // TC01 - Verify Timesheet page
        await test.step('TC01 - Verify Timesheet page opens', async () => {
            await expect(page).toHaveURL(/time\/viewEmployeeTimesheet/);
            console.log('Current URL:', page.url());
            console.log('Page title:', await page.title());
            console.log('Timesheet page opened successfully');
        });

        // TC02 - Search employee
        await test.step('TC02 - Search employee in Timesheet', async () => {
            await timesheetpage.enterEmployeeName('a');
            await page.waitForTimeout(3000);
            console.log('Employee name entered successfully');
        });

        // TC03 - Click View button
        await test.step('TC03 - Click View button and verify action', async () => {
            await timesheetpage.clickView();
            console.log('View button clicked successfully');
            await timesheetpage.clickonCreateTime();
            await timesheetpage.ClickOnTimeEdit();
        });

        // TC04 - Edit Time
        await test.step('TC04 - Edit Time for Employee', async () => {
            await timesheetpage.selectProject('a', 'ACME Ltd - ACME Ltd', 0);
            await timesheetpage.selectTheActivity('Administration');
            await timesheetpage.editMondayTiming('11:30');
            await timesheetpage.clickOnAddButton();
            await timesheetpage.selectProject('s', 'Apache Software Foundation - Alleen', 1);
            await timesheetpage.selectTheActivity('Customizations');
        });
    });
});