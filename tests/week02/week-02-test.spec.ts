import { test, expect } from "@playwright/test";

test.describe("Login tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");
  });

  test("Username field is visible", async ({ page }) => {
    await expect(page.getByLabel("Username")).toBeVisible();
  });

  test("Password field is visible", async ({ page }) => {
    await expect(page.getByLabel("Password")).toBeVisible();
  });

  test("Login button is visible", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Login" })).toBeVisible();
  });

  test("Login with correct credentials", async ({ page }) => {
    await page.getByLabel("Username").fill("tomsmith");
    await page.getByLabel("Password").fill("SuperSecretPassword!");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
  });

  test("Login with incorrect password", async ({ page }) => {
    await page.getByLabel("Username").fill("tomsmith");
    await page.getByLabel("Password").fill("wrong");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByText("Your password is invalid!")).toBeVisible();

    await expect(page).toHaveURL("https://the-internet.herokuapp.com/login");
  });

  test("Loging with empty username", async ({ page }) => {
    await page.getByLabel("Username").fill("");
    await page.getByLabel("Password").fill("wrong");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByText("Your username is invalid!")).toBeVisible();

    await expect(page).toHaveURL("https://the-internet.herokuapp.com/login");
  });
});
