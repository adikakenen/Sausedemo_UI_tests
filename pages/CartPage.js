const { expect } = require('@playwright/test');

class CartPage {

    constructor(page) {
        this.page = page;

        this.addBackpackButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartIcon = page.locator('.shopping_cart_link');

        this.cartItem = page.locator('.cart_item');
        this.itemName = page.locator('.inventory_item_name');
        this.itemPrice = page.locator('.inventory_item_price');

        this.removeButton = page.locator('#remove-sauce-labs-backpack');
    }

    async addBackpackToCart() {
        await this.addBackpackButton.click();
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async verifyCartBadge(count) {
        await expect(this.cartBadge).toHaveText(count.toString());
    }

    async verifyItemName(name) {
        await expect(this.itemName).toHaveText(name);
    }

    async verifyItemPrice(price) {
        await expect(this.itemPrice).toHaveText(price);
    }

    async removeItem() {
        await this.removeButton.click();
    }

    async verifyCartIsEmpty() {
        await expect(this.cartItem).toHaveCount(0);
    }
}

module.exports = CartPage;