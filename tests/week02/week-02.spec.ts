import { test, expect } from "@playwright/test";

test("homepage has the correct title", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await expect(page).toHaveTitle(/Playwright/);
});

test("homepage has a visible heading", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await expect(
    page.getByRole("heading", {
      name: "Playwright enables reliable web automation for testing, scripting, and AI agents.",
    })
  ).toBeVisible();
});

test("home URL is correct", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveURL("https://playwright.dev/");
});

test("homepage title is correct", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await expect(page).toHaveTitle(/Playwright/);
});

test("homepage heading is visible", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  await expect(
    page.getByRole("heading", {
      name: "Playwright enables reliable web automation for testing, scripting, and AI agents.",
    })
  ).toBeVisible();
});

test("homepage URL is correct", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveURL("https://playwright.dev/");
});

test("homepage displays the correct informationnn", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/);

  await expect(
    page.getByRole("heading", {
      name: "Playwright enables reliable web automation for testing, scripting, and AI agents.",
    })
  ).toBeVisible();

  await expect(page).toHaveURL("https://playwright.dev/");
});

test("homepage displays the correct information", async ({ page }) => {
  await page.goto("https://playwright.dev/");
  await expect(page).toHaveTitle(/Playwright/);
  await expect(
    page.getByRole("heading", {
      name: "Playwright enables reliable web automation for testing, scripting, and AI agents.",
    })
  ).toBeVisible();
  await expect(page).toHaveURL("https://playwright.dev/");
});

test("homepage passes all checks", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  await expect(page).toHaveTitle(/Playwright/);

  await expect(
    page.getByRole("heading", {
      name: "Playwright enables reliable web automation for testing, scripting, and AI agents.",
    })
  ).toBeVisible();

  await expect(page).toHaveURL("https://playwright.dev/");
});

test("get started link is visible", async ({ page }) => {
  await page.goto("https://playwright.dev/");

  await expect(page.getByRole("link", { name: "Get started" })).toBeVisible();
});

test("Playwright documentation URL is correct", async ({ page }) => {
  await page.goto("https://playwright.dev/docs/intro");

  await expect(page).toHaveURL("https://playwright.dev/docs/intro");
});

test("documentation page has the correct title", async ({ page }) => {
  await page.goto("https://playwright.dev/docs/intro");
  await expect(page).toHaveTitle(/Playwright/);
  await expect(
    page.getByRole("heading", { name: "Installation" })
  ).toBeVisible();
});

test("documentation page passes all checks", async ({ page }) => {
  await page.goto("https://playwright.dev/docs/intro");

  await expect(page).toHaveTitle(/Playwright/);

  await expect(
    page.getByRole("heading", { name: "Installation" })
  ).toBeVisible();

  await expect(page).toHaveURL("https://playwright.dev/docs/intro");
});

test("Login with incorrect password", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  await page.getByLabel("Username").fill("tomsmith");
  await page.getByLabel("Password").fill("test");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByText("Your password is invalid!")).toBeVisible();

  await expect(page).toHaveURL("https://the-internet.herokuapp.com/login");
});

test("Empy username field", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");

  await page.getByLabel("Username").fill("");
  await page.getByLabel("Password").fill("test");

  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByText("Your username is invalid!")).toBeVisible();

  await expect(page).toHaveURL("https://the-internet.herokuapp.com/login");
});

/*test.describe("Login tests", () => {
  test.beforeAll(async () => {
    console.log("Starting login tests");
  });

  test.afterAll(async () => {
    console.log("All login tests finished");
  });

  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");
  });

  test.afterEach(async () => {
    console.log("A test has finished");
  });

  test("Login page has correct url", async ({ page }) => {
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/login");
  });

  test("Username field is visible", async ({ page }) => {
    await expect(page.getByLabel("Username")).toBeVisible();
  });
});*/

test.describe("Login tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/login");
  });

  test("Login page has correct URL", async ({ page }) => {
    await expect(page).toHaveURL("https://the-internet.herokuapp.com/login");
  });

  test("Username field is visible", async ({ page }) => {
    await expect(page.getByLabel("Username")).toBeVisible();
  });
});

test.describe("Homepage tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://playwright.dev/");
  });
    test("Homepage has correct title", async ({ page }) => {
      await expect(page).toHaveTitle(
        "Fast and reliable end-to-end testing for modern web apps | Playwright"
      );
    });

});
