import { test } from '../Fixtures/customFixtures';
import * as allure from 'allure-js-commons';

test.describe.serial('My Info Module', () => {
      test.setTimeout(120000);

    test('1.Verify Personal Details Update', async ({ leftPanelPage, myinfopage }) => {

        // Allure metadata
        await allure.epic('Employee Management');
        await allure.feature('My Info');
        await allure.story('Update Personal Details');
        await allure.severity('critical');
        await allure.owner('Ayush Gupta');

        await test.step('Navigate to My Info module', async () => {
            await leftPanelPage.clickOnMyinfo();
        });

        await test.step('Verify Personal Details page', async () => {
            await myinfopage.validatemyinfoPageVisibility();
        });

        await test.step('Update First Name', async () => {
            await myinfopage.enterFirstName('Ayush');
        });

        await test.step('Update Middle Name', async () => {
            await myinfopage.entermiddlename('Kumar');
        });

        await test.step('Update Last Name', async () => {
            await myinfopage.enterlastname('Gupta');
        });

        await test.step('Update Employee Id', async () => {
            await myinfopage.enteremployeeId('abc');
        });

        await test.step('Save Personal Details', async () => {
            await myinfopage.clickonsavebutton();
        });

        await test.step('Verify success message', async () => {
            await myinfopage.validatesuccessmessageVisibility();
        });
    });

    test('2.Verify Contact Details Update', async ({ leftPanelPage, myinfopage }) => {

        await test.step('Navigate to My Info module', async () => {
            await leftPanelPage.clickOnMyinfo();
        });

        await test.step('Verify Personal Details page', async () => {
            await myinfopage.validatemyinfoPageVisibility();
        });

        await test.step('Navigate to Contact Details section', async () => {
            await myinfopage.clickoncontactdetails();
        });

        await test.step('Update Street 1', async () => {
            await myinfopage.enterstreet1('123 Main St');
        });

        await test.step('Update City', async () => {
            await myinfopage.entercity('New York');
        });

        await test.step('Update State', async () => {
            await myinfopage.enterstate('NY');
        });

        await test.step('Update Zip Code', async () => {
            await myinfopage.enterzipcode('10001');
        });

        await test.step('Select Country', async () => {
            await myinfopage.clickoncountry();
        });

        await test.step('Save Contact Details', async () => {
            await myinfopage.clickonsaveButton();
        });

        await test.step('Attach a file', async () => {
            await myinfopage.uploadAttachment();
        });

        await test.step('Click on Edit Button', async () => {
            await myinfopage.clickoneditbutton();
        });

        await test.step('Enter Comment', async () => {
            await myinfopage.entercomment('This is a test comment.');
        });

        await test.step('Save Comment', async () => {
            await myinfopage.clickonsavecommentbutton();
        });

        await test.step('Download Attachment', async () => {
            await myinfopage.clickondownloadbutton();
        });

        await test.step('Delete Attachment', async () => {
            await myinfopage.clickondeletebutton();
            await myinfopage.clickonyesdeletebutton();
        });
    });
});