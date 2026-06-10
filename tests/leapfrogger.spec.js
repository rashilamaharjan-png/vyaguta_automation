const { test, expect } = require('@playwright/test');
import { LeapfroggerPage } from '../pages/leapfroggerPage';
import addLeapfrogger from '../testData/addLeapfrogger.json';


// const { selectDate } = require('../utils/datePicker');

test('Add Leapfrogger', async ({ page }) => {

    const leapfroggerPage = new LeapfroggerPage(page);

    await leapfroggerPage.goto();

    await leapfroggerPage.closeDialog();

    await leapfroggerPage.navigateToPeoplePage();
    await expect(page).toHaveURL(`${process.env.QA_URL}leapfroggers`);

    await leapfroggerPage.clickAddLeapfrogger();
    await expect(page).toHaveURL(`${process.env.QA_URL}leapfroggers/create`);

    await leapfroggerPage.enterFirstName(addLeapfrogger.officialInformation.firstName);
    await leapfroggerPage.enterLastName(addLeapfrogger.officialInformation.lastName);
    await leapfroggerPage.enterDate(addLeapfrogger.officialInformation.dateOfJoining);
    await leapfroggerPage.enterEmail(addLeapfrogger.officialInformation.email);
    await leapfroggerPage.selectDepartment(addLeapfrogger.officialInformation.department);
    await leapfroggerPage.selectLeaveIssuer(addLeapfrogger.officialInformation.leaveIssuerName);
    await leapfroggerPage.selectTeamManager(addLeapfrogger.officialInformation.teamManagerName);
    // await leapfroggerPage.setAvailabilityTime(page, "10:00 AM");
    // await leapfroggerPage.setEndTime(addLeapfrogger.officialInformation.endTime);
    // await leapfroggerPage.uploadPhoto('testData/profile.png');

});