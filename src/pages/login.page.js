import { Page } from "playwright/test";

export class LoginPage {
  locatorUserName = "#user-name";
  locatorPassword = "#password";
  locatorButtonLogin = "#login-button";

  /**
   * @param {Page} page
   */

  baseUrl = "https://www.saucedemo.com/";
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
}
