const { test } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const CartPage = require('../pages/CartPage');

test.describe('Cart Tests', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

    });

    test('Add product to cart', async ({ page }) => {

        const cartPage = new CartPage(page);

        await cartPage.addBackpackToCart();

        await cartPage.verifyCartBadge(1);

        await cartPage.openCart();

        await cartPage.verifyItemName('Sauce Labs Backpack');

        await cartPage.verifyItemPrice('$29.99');

    });

    test('Remove product from cart', async ({ page }) => {

        const cartPage = new CartPage(page);

        await cartPage.addBackpackToCart();

        await cartPage.openCart();

        await cartPage.removeItem();

        await cartPage.verifyCartIsEmpty();

    });

});