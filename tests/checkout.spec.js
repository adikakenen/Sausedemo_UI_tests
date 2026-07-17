const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');

test.describe('Checkout Tests', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

    });

    test('Successful checkout', async ({ page }) => {

        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await cartPage.addBackpackToCart();
        await cartPage.openCart();

        await checkoutPage.startCheckout();

        await checkoutPage.fillInformation(
            'Adinai',
            'Kenenbaeva',
            '720000'
        );

        await checkoutPage.continueCheckout();

        await checkoutPage.finishCheckout();

        await checkoutPage.verifyOrderCompleted();

    });

    test('Checkout without required fields', async ({ page }) => {

        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await cartPage.addBackpackToCart();
        await cartPage.openCart();

        await checkoutPage.startCheckout();

        await checkoutPage.continueCheckout();

        await checkoutPage.verifyError(
            'Error: First Name is required'
        );

    });

});