import { expect } from '@playwright/test';

export class LoginPage {

    constructor(page) {
        this.page = page;

        // Locators
        this.continueWithGoogleBtn =
            page.getByRole('link', { name: 'Continue with Google' });
    }

    async goto() {
        await this.page.goto(process.env.BASE_URL);
    }

    // Method to perform Google login and save authentication session
    async saveAuthSession() {
        await this.page.context().storageState({
            path: 'auth.json'
        });
    }

}

