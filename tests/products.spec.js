const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const ProductsPage = require('../pages/ProductsPage');

test.describe('Products Tests', () => {

    test.beforeEach(async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

    });

    test('Check products count', async ({ page }) => {

        const productsPage = new ProductsPage(page);

        const count = await productsPage.getProductsCount();

        expect(count).toBe(6);

    });

    test('Check sorting Low to High', async ({ page }) => {

        const productsPage = new ProductsPage(page);

        await productsPage.sortLowToHigh();

        const prices = await productsPage.getPrices();

        const sortedPrices = [...prices].sort((a, b) => a - b);

        expect(prices).toEqual(sortedPrices);

    });

});