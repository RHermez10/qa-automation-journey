import { test, expect } from "@playwright/test";

test("fill in username", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  await page.getByLabel("username").fill("tomsmith");
});

test("verifies the username", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  await page.getByLabel("username").fill("tomsmith");

  await expect(page.getByLabel("username")).toHaveValue("tomsmith");
});

test("replace the username", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  await page.getByLabel("username").fill("tom");
  await page.getByLabel("username").fill("tomsmith");

  await expect(page.getByLabel("username")).toHaveValue("tomsmith");
});

test("fill in two fields", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  await page.getByLabel("username").fill("tomsmith");
  await page.getByLabel("password").fill("SuperSecretPassword!");

  await expect(page.getByLabel("username")).toHaveValue("tomsmith");
  await expect(page.getByLabel("password")).toHaveValue("SuperSecretPassword!");
});

test("clear a textbox", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  await page.getByLabel("username").fill("tomsmith");

  await page.getByLabel("username").clear();

  await expect(page.getByLabel("username")).toHaveValue("");
});

test("find a number input", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/inputs");

  await expect(page.getByRole("spinbutton")).toBeVisible();
});

test("Check delete button is visible ", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");

  await page.getByRole("button", {name: 'Add Element'}).click();

  await expect(page.getByRole('button', {name: 'Delete'})).toBeVisible();


});

test('Dropdowns', async ({page})=>{
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  await page.locator('#dropdown').selectOption('1');

  await expect(page.locator('#dropdown')).toHaveValue('1');
})

test('Dropdowns with label', async ({page})=>{
  await page.goto('https://the-internet.herokuapp.com/dropdown');

await page.locator('#dropdown').selectOption({ label: 'Option 1' });

  await expect(page.locator('#dropdown')).toHaveValue('1');
})


test.only('verify a new browser tab', async ({ page, context }) => {

    await page.goto('https://the-internet.herokuapp.com/windows');

    const newPagePromise = context.waitForEvent('page');

    await page.getByRole('link', { name: 'Click Here' }).click();

    const newPage = await newPagePromise;

    await expect(
        newPage.getByRole('heading', { name: 'New Window' })
    ).toBeVisible();

});