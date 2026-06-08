import { expect } from '@playwright/test';

export class LeapfroggerPage {

    constructor(page) {

        this.page = page;

        // Locators
        this.dialogImage = page.getByRole('dialog').getByRole('img');

        this.peopleMenu = page.locator('#header').getByRole('link', { name: 'People' });

        this.addLeapfroggerBtn = page.getByRole('link', {name: 'Add Leapfrogger'});

        this.firstNameInput = page.getByRole('textbox', {name: 'Ribby',exact: true});

        this.lastNameInput = page.getByRole('textbox', {name: 'Frog',exact: true});

        // this.dateInput = page.getByRole('textbox', {name: 'Select Date'});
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

    async fillLeapfroggerForm(firstName, lastName, date) {

        await this.firstNameInput.fill(firstName);

        await this.lastNameInput.fill(lastName);

        // await this.dateInput.fill(date);
    }
}