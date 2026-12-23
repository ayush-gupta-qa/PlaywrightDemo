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
     
    test('3.Verify Emergency Contact Update', async ({ leftPanelPage, myinfopage }) => {
            
        await test.step('Navigate to My Info module', async () => {
            await leftPanelPage.clickOnMyinfo();
        });

        await test.step('Verify Personal Details page', async () => {
            await myinfopage.validatemyinfoPageVisibility();
        });

        await test.step('Navigate to Emergency Contact section', async () => {
            await myinfopage.clickonEmergencyContact();
        });

        await test.step('Click on Add Button', async () => {
            await myinfopage.clickonaddbutton();
        });

        await test.step('Enter Name', async () => {
            await myinfopage.entername('John Doe');
        });

        await test.step('Enter Relationship', async () => {
            await myinfopage.enterrelationship('Brother');
        });

        await test.step('Enter Home Telephone', async () => {
            await myinfopage.enterhomeTelephone('1234567890');
        });

        await test.step('Save Emergency Contact', async () => {
            await myinfopage.clickonsaveEmergencyContactButton();
        });

        await test.step('Edit Emergency Contact', async () => {
            await myinfopage.clickoneditEmergencyContactButton();
            await myinfopage.entermobile('0987654321');
            await myinfopage.clickonsavebuttonEmergencyContact();
        });

        await test.step('Delete Emergency Contact', async () => {
            await myinfopage.clickondeleteEmergencyContactButton();
            await myinfopage.clickonyesdeleteEmergencyContactButton();
        });
    });

    test('4.Verify Dependents Update', async ({ leftPanelPage, myinfopage }) => {

        await test.step('Navigate to My Info module', async () => {
            await leftPanelPage.clickOnMyinfo();
        });

        await test.step('Verify Personal Details page', async () => {
            await myinfopage.validatemyinfoPageVisibility();
        });

        await test.step('Navigate to Dependents section', async () => {
            await myinfopage.clickondependents();
        });

        await test.step('Click on Add Button', async () => {
            await myinfopage.clickonaddbuttondependents();
        });

        await test.step('Enter Name', async () => {
            await myinfopage.enternamedependents('Jane Doe');
        });

        await test.step('Select Relationship', async () => {
            await myinfopage.clickonrelationship();
        });

        await test.step('Save Dependent', async () => {
            await myinfopage.clickonsavebuttondependents();
        });

        await test.step('Edit Dependent', async () => {
            await myinfopage.clickoneditbuttondependents();
            await myinfopage.clickondateofbirth();
            await myinfopage.clickonsaveButtondependents();
        });

        await test.step('Delete Dependent', async () => {
            await myinfopage.clickondeletebuttondependents();
            await myinfopage.clickonyesdeletebuttondependents();
        });
    });
    test('5.Verify Immigration Update', async ({ leftPanelPage, myinfopage }) => {

        await test.step('Navigate to My Info module', async () => {
            await leftPanelPage.clickOnMyinfo();
        });

        await test.step('Verify Personal Details page', async () => {
            await myinfopage.validatemyinfoPageVisibility();
        });

        await test.step('Navigate to Immigration section', async () => {
            await myinfopage.clickonimmigration();
        });

        await test.step('Click on Add Button', async () => {
            await myinfopage.clickonaddbuttonimmigration();
        });

        await test.step('Enter Number', async () => {
            await myinfopage.enternumber('A1234567');
        });

        await test.step('Save Immigration', async () => {
            await myinfopage.clickonsavebuttonimmigration();
        });

        await test.step('Edit Immigration', async () => {
            await myinfopage.clickoneditbuttonimmigration();
        });

        await test.step('Select Country', async () => {
            await myinfopage.clickonselectcountry();
        });

        await test.step('Save Immigration', async () => {
            await myinfopage.clickonsaveButtonimmigration();
        });

        await test.step('Delete Immigration', async () => {
            await myinfopage.clickondeleteButtonimmigration();
            await myinfopage.clickonyesdeleteButtonimmigration();
        });
      });

    test('6.Verify Qualifications Update', async ({ leftPanelPage, myinfopage }) => {
        
        await test.step('Navigate to My Info module', async () => {
            await leftPanelPage.clickOnMyinfo();
        });

        await test.step('Verify Personal Details page', async () => {
            await myinfopage.validatemyinfoPageVisibility();
        });

        await test.step('Navigate to Qualifications section', async () => {
            await myinfopage.clickonQualifications();
        });

        await test.step('Click on Add Button', async () => {
            await myinfopage.clickonaddbuttonQualifications();
        });

        await test.step('Enter Company', async () => {
            await myinfopage.entercompany('ABC Corp');
        });

        await test.step('Enter Job Title', async () => {
            await myinfopage.enterjobtitle('Software Engineer');
        });

        await test.step('Save Qualification', async () => {
            await myinfopage.clickonsavebuttonQualifications();
        });

        await test.step('Edit Qualification', async () => {
            await myinfopage.clickoneditbuttonQualifications();
        });

        await test.step('Enter Comment', async () => {
            await myinfopage.entercommentQualifications('This is a test comment for qualifications.');
        });

        await test.step('Save Comment', async () => {
            await myinfopage.clickonsavecommentbuttonQualifications();
        });

        await test.step('Delete Qualification', async () => {
            await myinfopage.clickondeletebuttonQualifications();
            await myinfopage.clickonyesdeletebuttonQualifications();
        });
    });
    test('7.Verify Memberships Update', async ({ leftPanelPage, myinfopage }) => {
            await test.step('Navigate to My Info module', async () => {
            await leftPanelPage.clickOnMyinfo();
        });

        await test.step('Verify Personal Details page', async () => {
            await myinfopage.validatemyinfoPageVisibility();
        });

        await test.step('Navigate to Memberships section', async () => {
            await myinfopage.clickonMemberships();
        });

        await test.step('Click on Add Button', async () => {
            await myinfopage.clickonaddbuttonmemberships();
        });

        await test.step('Select Membership', async () => {
            await myinfopage.clickonmembership();
            await myinfopage.clickonselectmembership();
        });

        await test.step('Save Membership', async () => {
            await myinfopage.clickonsavebuttonmemberships();
        });
        
        await test.step('Edit Membership', async () => {
            await myinfopage.clickoneditbuttonmemberships();
        });

        await test.step('Enter Subcription Amount', async () => {
            await myinfopage.entersubcriptionamount('10');
        });

        await test.step('Save Memberships', async () => {
            await myinfopage.clickonSaveButtonmemberships();
        });

        await test.step('Delete Memberships', async () => {
            await myinfopage.clickondeletebuttonmemberships();
            await myinfopage.clickonyesdeletebuttonmemberships();
        });
    });
});