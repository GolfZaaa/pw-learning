import { Page } from "playwright/test";
import { removeSlashUrl } from "../utils";

export class LoginPage {
  locatorUserName = "#user-name";
  locatorPassword = "#password";
  locatorButtonLogin = "#login-button";
  locatorErrorMessage = '[data-test="error"]';


  /**
   * @param {Page} page
   */

  baseUrl = "https://www.saucedemo.com";
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(this.baseUrl);
  }

  async fillUserPassword(username, password) {
    await this.page.locator(this.locatorUserName).fill(username);
    await this.page.locator(this.locatorPassword).fill(password);
  }

  async clickLogin() {
    await this.page.click(this.locatorButtonLogin);
  }

  async getUserName() {
    return await this.page.locator("#user-name").inputValue();
  }

  async getPassword() {
    return await this.page.locator("#password").inputValue();
  }

  async getErrorMessage() {
    try {
      return this.page.locator(this.locatorErrorMessage).textContent();
    } catch (error) {}
    return "";
  }

  isValidUrl() {
    const url = removeSlashUrl(this.page.url());
    return url === this.baseUrl;
  }
}
