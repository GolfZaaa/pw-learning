import { expect } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { test } from "../pages/base"

test("Input fields should display as the data that was filled", async ({loginPage}) => {
    await loginPage.goto();
    await loginPage.fillUserPassword("standard_user","secret_sauce")

    expect(await loginPage.getUserName()).toBe("standard_user");
    expect(await loginPage.getPassword()).toBe("secret_sauce");
});
 