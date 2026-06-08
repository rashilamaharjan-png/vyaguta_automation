const { test } = require('@playwright/test');
import { LoginPage } from '../pages/loginPage';

test('Google Login Setup', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await page.pause();

    await loginPage.saveAuthSession();
});