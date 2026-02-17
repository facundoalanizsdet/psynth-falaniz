import { Page, Locator } from '@playwright/test';

/**
 * Page Object representing the Login Page of SauceDemo.
 * Handles authentication interactions and error message retrieval.
 */
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  /**
   * Navigates to the base URL of the application.
   */
  async navigate() {
    await this.page.goto('/');
  }

  /**
   * Performs the login action.
   * @param username The username to login with.
   * @param password The password (optional, for negative testing).
   */
  async login(username: string, password?: string) {
    await this.usernameInput.fill(username);
    if (password) {
      await this.passwordInput.fill(password);
    }
    await this.loginButton.click();
  }

  /**
   * Retrieves the current error message text from the login form.
   * @returns The error message string or null.
   */
  async getErrorMessageText() {
    return await this.errorMessage.textContent();
  }
}
