import { test } from '../Fixtures/customFixtures';
import * as allure from 'allure-js-commons';

test.describe.serial('Directory Module', () => {
      test.setTimeout(120000);

    test('1.Verify Directory Tab', async ({ leftPanelPage, directory }) => {

        // Allure metadata
        await allure.epic('Employee Management');
        await allure.feature('Directory');
        await allure.story('Verify Directory Module');
        await allure.severity('critical');
        await allure.owner('Ayush Gupta');

        await test.step('Navigate to Directory module', async () => {
            await leftPanelPage.clickOnDirectory();
        });

        await test.step('Verify Directory page', async () => {
            await directory.validatedirectoryPageVisibility();
        });

        await test.step('Enter and select Employee Name', async () => {
            await directory.enteremployeeName('a');
        });

        await test.step('Search Directory', async () => {
            await directory.validatedirectoryPageVisibility();
        });
    });
});