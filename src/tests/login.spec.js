import { expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { test } from "../pages/base"

test.beforeEach(async({loginPage}) => {
    await loginPage.goto();
});

test("Input fields should display as the data that was filled", async ({loginPage}) => {
    await loginPage.fillUserPassword("standard_user","secret_sauce")
    expect(await loginPage.getUserName()).toBe("standard_user");
    expect(await loginPage.getPassword()).toBe("secret_sauce");
});
 

test("Should show an error message if log in without a username", async ({loginPage}) => {
   await loginPage.fillUserPassword("","secret_sauce")
   await loginPage.clickLogin();
   const errorMessage = await loginPage.getErrorMessage();
   expect(errorMessage).toContain("is required")
   expect(loginPage.isValidUrl()).toBe(true)
});

