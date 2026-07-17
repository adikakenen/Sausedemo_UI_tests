const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('Successful login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        'standard_user',
        'secret_sauce'
    );

    await expect(page).toHaveURL(/inventory.html/);
});
test('Locked user cannot login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login('locked_out_user', 'secret_sauce');

    await loginPage.checkError(
        'Epic sadface: Sorry, this user has been locked out.'
    );
});
test('Login with invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login('standard_user', 'wrong_password');

    await loginPage.checkError(
        'Epic sadface: Username and password do not match any user in this service'
    );
});