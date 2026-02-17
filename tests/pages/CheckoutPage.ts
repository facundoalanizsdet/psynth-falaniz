import { Page, Locator } from '@playwright/test';

/**
 * Page Object representing the multi-step Checkout process.
 * Manages user information entry, final review, and order completion.
 */
export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly backHomeButton: Locator;
  readonly checkoutCompleteHeader: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.checkoutCompleteHeader = page.locator('.complete-header');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  /**
   * Fills the "Your Information" step of the checkout.
   * @param firstName User's first name.
   * @param lastName User's last name.
   * @param postalCode Zip or Postal Code.
   */
  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Continues to the next step of the checkout (Overview).
   */
  async continueCheckout() {
    await this.continueButton.click();
  }

  /**
   * Finalizes the purchase.
   */
  async finishCheckout() {
    await this.finishButton.click();
  }

  /**
   * Retrieves the success message after order completion.
   */
  async getOrderCompleteMessage() {
    return await this.checkoutCompleteHeader.textContent();
  }

  /**
   * Retrieves any validation error messages displayed during checkout.
   */
  async getErrorMessageText() {
    return await this.errorMessage.textContent();
  }
}
