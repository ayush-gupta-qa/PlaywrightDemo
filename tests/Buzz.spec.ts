import { test, expect } from '../Fixtures/customFixtures';
import * as allure from 'allure-js-commons';

test.describe.serial('Buzz Module', () => {
      test.setTimeout(120000);

    test('1.Verify Buzz Tab', async ({ leftPanelPage, buzz }) => {

        // Allure metadata
        await allure.epic('Employee Management');
        await allure.feature('Buzz');
        await allure.story('Verify Buzz Module');
        await allure.severity('critical');
        await allure.owner('Ayush Gupta');

        await test.step('Navigate to Buzz module', async () => {
            await leftPanelPage.clickOnBuzz();
        });

        await test.step('Verify Buzz page', async () => {
            await buzz.validatebuzzPageVisibility();
        });

        await test.step('Enter new post', async () => {
            await buzz.enternewpost('xyz');
        });

        await test.step('Click on Post button', async () => {
            await buzz.clickonpost();
        });

        await test.step('Verify the Success message', async () => {
            await buzz.validatesuccessMessage();
        });
    });
});