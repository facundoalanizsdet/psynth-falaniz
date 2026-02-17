import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

/**
 * E2E Test Suite for the SauceDemo application.
 * These tests cover the most critical user journeys, including happy paths, 
 * edge cases, and specific persona-based behaviors (Problem User).
 */
test.describe('SauceDemo E2E Tests', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    // Initialize Page Objects before each test for better isolation
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    await loginPage.navigate();
  });

  /**
   * TC01: Verifies that a standard user can successfully log in and reach the products page.
   */
  test('TC01: Login - Success', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
  });

  /**
   * TC02: Verifies that adding an item from the inventory updates the cart badge correctly.
   */
  test('TC02: Inventory - Add to Cart', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  /**
   * TC06: Full E2E Journey - From Login to a successful order completion.
   */
  test('TC06: Checkout - Complete Order', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation('John', 'Doe', '12345');
    await checkoutPage.continueCheckout();
    await checkoutPage.finishCheckout();
    await expect(checkoutPage.checkoutCompleteHeader).toHaveText('Thank you for your order!');
  });

  /**
   * TC08: Negative test verifying that incorrect credentials trigger the appropriate error message.
   */
  test('TC08: Login - Invalid Credentials', async ({ page }) => {
    await loginPage.login('standard_user', 'wrong_password');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match any user in this service');
  });

  /**
   * TC09: Negative test verifying behavior for a specifically locked out user account.
   */
  test('TC09: Login - Locked Out User', async ({ page }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out.');
  });

  /**
   * TC10: Edge case verifying form validation when mandatory checkout fields are missing.
   */
  test('TC10: Checkout - Missing Information', async ({ page }) => {
      await loginPage.login('standard_user', 'secret_sauce');
      await inventoryPage.addItemToCart('Sauce Labs Bike Light');
      await inventoryPage.goToCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.fillInformation('Jane', 'Doe', ''); // Missing Zip
      await checkoutPage.continueCheckout();
      await expect(checkoutPage.errorMessage).toContainText('Error: Postal Code is required');
  });

  /**
   * TC12: Persona validation for 'problem_user'.
   * Verifies that the UI correctly displays broken images (as part of the persona's known issues).
   */
  test('TC12: Problem User - Broken Images', async ({ page }) => {
    await loginPage.login('problem_user', 'secret_sauce');
    const images = await inventoryPage.getAllImages();
    let brokenImagesCount = 0;

    for (const img of images) {
        const src = await img.getAttribute('src');
        if (src?.includes('sl-404')) {
            brokenImagesCount++;
        }
    }
    
    // Assertion: Verify that at least one image is broken (expected behavior for this user)
    expect(brokenImagesCount).toBeGreaterThan(0);
  });

  /**
   * TC13: Persona validation for 'problem_user'.
   * Verifies a known bug where this user cannot complete checkout due to input field errors.
   */
  test('TC13: Problem User - Checkout Error', async ({ page }) => {
    await loginPage.login('problem_user', 'secret_sauce');
    await inventoryPage.addItemToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillInformation('Problem', 'User', '12345');
    await checkoutPage.continueCheckout();
    await expect(checkoutPage.errorMessage).toContainText('Error: Last Name is required');
  });
});
