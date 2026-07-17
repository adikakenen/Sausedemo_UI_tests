const { expect } = require('@playwright/test');

class ProductsPage {

    constructor(page) {
        this.page = page;

        this.inventoryItems = page.locator('.inventory_item');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.itemPrices = page.locator('.inventory_item_price');
    }

    async getProductsCount() {
        return await this.inventoryItems.count();
    }

    async sortLowToHigh() {
        await this.sortDropdown.selectOption('lohi');
    }

    async getPrices() {
        const prices = await this.itemPrices.allTextContents();

        return prices.map(price =>
            parseFloat(price.replace('$', ''))
        );
    }
}

module.exports = ProductsPage;