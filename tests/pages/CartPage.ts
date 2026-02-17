import { Page, Locator } from '@playwright/test';

/**
 * Page Object representing the Shopping Cart page.
 * Handles item verification and transition to checkout.
 */
export class CartPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.cartItems = page.locator('.cart_item');
  }

  /**
   * Clicks the Checkout button to proceed to the information form.
   */
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  /**
   * Returns an array of strings containing the names of all items currently in the cart.
   */
  async getCartItemNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }

  /**
   * Removes an item from the cart view.
   * @param itemName Exact name of the item to remove.
   */
  async removeCartItem(itemName: string) {
    await this.page.locator('.cart_item', { hasText: itemName }).locator('button').click();
  }
}
