const { expect } = require('@playwright/test');

class CheckoutPage {

    constructor(page) {
        this.page = page;

        this.checkoutButton = page.locator('#checkout');

        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');

        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');

        this.completeHeader = page.locator('.complete-header');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async startCheckout() {
        await this.checkoutButton.click();
    }

    async fillInformation(first, last, zip) {
        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(zip);
    }

    async continueCheckout() {
        await this.continueButton.click();
    }

    async finishCheckout() {
        await this.finishButton.click();
    }

    async verifyOrderCompleted() {
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
    }

    async verifyError(message) {
        await expect(this.errorMessage).toContainText(message);
    }
}

module.exports = CheckoutPage;