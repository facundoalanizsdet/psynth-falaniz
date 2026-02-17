import { Page, Locator } from '@playwright/test';

/**
 * Page Object representing the main Product Inventory Page.
 * Manages product selection, cart badge status, and navigation to the cart.
 */
export class InventoryPage {
  readonly page: Page;
  readonly productItem: Locator;
  readonly cartBadge: Locator;
  readonly shoppingCartLink: Locator;
  readonly menuButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productItem = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutButton = page.locator('#logout_sidebar_link');
  }

  /**
   * Adds an item to the cart by its name.
   * Locates the item container and clicks the 'Add to cart' button.
   * @param itemName Exact name of the product.
   */
  async addItemToCart(itemName: string) {
    await this.page.locator('.inventory_item', { hasText: itemName }).locator('button').click();
  }

  /**
   * Removes an item from the cart from the inventory view.
   * @param itemName Exact name of the product.
   */
  async removeItemFromCart(itemName: string) {
      await this.page.locator('.inventory_item', { hasText: itemName }).locator('button').click();
  }
  
  /**
   * Gets the current number of items displayed on the cart badge.
   */
  async getCartBadgeCount() {
    return await this.cartBadge.textContent();
  }

  /**
   * Navigates to the Shopping Cart page.
   */
  async goToCart() {
    await this.shoppingCartLink.click();
  }

  /**
   * Performs logout through the sidebar menu.
   */
  async logout() {
    await this.menuButton.click();
    await this.logoutButton.click();
  }
  
  /**
   * Retrieves all product images to check for broken assets or inconsistencies.
   */
  async getAllImages() {
      return await this.page.locator('img.inventory_item_img').all();
  }
}
