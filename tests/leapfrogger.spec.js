const { test } = require('@playwright/test');
import { LeapfroggerPage } from '../pages/leapfroggerPage';

test('Add Leapfrogger', async ({ page }) => {

    const leapfroggerPage = new LeapfroggerPage(page);

    await leapfroggerPage.goto();

    await leapfroggerPage.closeDialog();

    await leapfroggerPage.navigateToPeoplePage();
    await expect(page).toHaveURL(`${process.env.QA_URL}leapfroggers`);

    await leapfroggerPage.clickAddLeapfrogger();
    await expect(page).toHaveURL(`${process.env.QA_URL}leapfroggers/create`);

    await leapfroggerPage.fillLeapfroggerForm(
        'Rashila',
        'Maharjan',
        '2024-06-01'
    );
});