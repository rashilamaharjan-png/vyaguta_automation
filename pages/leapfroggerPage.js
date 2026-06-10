import { test, expect } from '@playwright/test';

export class LeapfroggerPage {

    constructor(page) {

        this.page = page;

        // Locators
        this.dialogImage = page.getByRole('dialog').getByRole('img');
        this.peopleMenu = page.locator('#header').getByRole('link', { name: 'People' });
        this.addLeapfroggerBtn = page.getByRole('link', { name: 'Add Leapfrogger' });
        this.firstNameInput = page.getByRole('textbox', { name: 'Ribby', exact: true });
        this.lastNameInput = page.getByRole('textbox', { name: 'Frog', exact: true });
        this.dateInput = page.locator('input[placeholder="Select Date"]');
        this.employeeEmail = page.locator('input[name="username"]');
        this.departmentInput = page.locator('#react-select-2-input');
        this.leaveIssuer = page.locator('#react-select-3-input');
        this.teamManager = page.locator('#react-select-4-input');
        this.availabilityTime1 = page.locator("//input[@value='09:00 AM']")
        this.availabilityTime2 = page.locator("//input[@value='06:00 PM']")
        this.workingshift = page.getByRole('combobox')
        this.workingType = page.locator('label.radio-label').locator('div').nth(0)
        this.photoUploadInput = page.locator('input[type="file"]');
    }

    async goto() {
        await this.page.goto(process.env.QA_URL);
    }

    async closeDialog() {
        await this.dialogImage.click();
    }

    async navigateToPeoplePage() {
        await this.peopleMenu.click();
    }

    async clickAddLeapfrogger() {
        await this.addLeapfroggerBtn.click();
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.clear();
        await this.firstNameInput.fill(firstName);
    }

    async enterLastName(lastName) {
        await this.lastNameInput.clear();
        await this.lastNameInput.fill(lastName);
    }

    async enterDate(date) {
        await this.dateInput.clear();
        await this.dateInput.fill(date);
    }

    async enterEmail(email) {
        await this.employeeEmail.clear();
        await this.employeeEmail.click();
        await this.employeeEmail.fill(email);
    }

    async selectDepartment(department) {
        await this.departmentInput.click();
        await this.departmentInput.fill(department);
        await this.page.keyboard.press('Enter');
    }

    async selectLeaveIssuer(leaveIssuerName) {
        await this.leaveIssuer.click();
        await expect(this.leaveIssuer).toHaveAttribute('aria-expanded', 'true');
        await this.leaveIssuer.fill(leaveIssuerName);
        await this.page.keyboard.press('Enter');
        await expect(this.leaveIssuer).toHaveValue(leaveIssuerName);
    }

    async selectTeamManager(teamManagerName) {
        await this.teamManager.click();
        await this.teamManager.fill(teamManagerName);
        await this.page.keyboard.press('Enter');
    }

    async setAvailabilityTime(page, newTime) {
        const selectControl = page.locator('.time-select__control');
        const selectInput = page.locator('.time-select__input');

        // Open the dropdown
        await selectControl.click();
        // await page.waitForSelector('.time-select__menu', { state: 'visible' });

        // Clear existing value and type new time
        await selectInput.press('Control+A');
        await selectInput.press('Delete');
        await selectInput.type(newTime, { delay: 50 });

        // Wait for option and select it
        await page.waitForSelector('.time-select__option', { state: 'visible' });
        await page.locator('.time-select__option', { hasText: newTime }).click();
    }


    //     async setAvailabilityTime(startTime) {
    //     await this.availabilityTime1.click();
    //     await this.availabilityTime1.clear();
    //     await this.availabilityTime1.fill(startTime, { delay: 50 });
    // }

    async setEndTime(endTime) {
        await this.availabilityTime2.click();
        await this.availabilityTime2.clear();
        await this.availabilityTime2.fill(endTime);
    }

    // await this.workingshift.click();
    // await this.page.keyboard.press('ArrowDown');
    // await this.page.keyboard.press('Enter');

    // await this.workingType.click();

//     async uploadPhoto(filePath) {
//     await this.photoUploadInput.setInputFiles(filePath);
//   }
}