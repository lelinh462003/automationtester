import { test, expect } from "@playwright/test";

const validUsername = {
    Username: "tomsmith",
    Password: "SuperSecretPassword!",
};

const invalidUsername = {
    Username: "tomsmith1",
    Password: "SuperSecretPassword!1",
};

test.describe("", async () => {
    test.beforeEach("TC01: Form Authentication", async ({ page }) => {
        await page.goto("https://the-internet.herokuapp.com/login");
    });

    test("Username and Password is correct ", async ({ page }) => {
        await page.getByRole("textbox", { name: "Username" }).fill(validUsername.Username);
        await page.getByRole("textbox", { name: "Password" }).fill(validUsername.Password);

        await page.getByRole("button", { name: "Login" }).click();

        expect(page.getByText("You logged into a secure area!")).toBeVisible();
        expect(
            page
                .locator("#content")
                .getByRole("heading", { name: "Welcome to the Secure Area. When you are done click logout below." }),
        );
    });

    test("Username and Password is False", async ({ page }) => {
        await page.getByRole("textbox", { name: "Username" }).fill(invalidUsername.Username);
        await page.getByRole("textbox", { name: "Password" }).fill(invalidUsername.Password);

        await page.getByRole("button", { name: "Login" }).click();

        expect(page.getByText("Your username is invalid!")).toBeVisible();
    });

    test("Logout", async ({ page }) => {
        await page.getByRole("textbox", { name: "Username" }).fill(validUsername.Username);
        await page.getByRole("textbox", { name: "Password" }).fill(validUsername.Password);

        await page.getByRole("button", { name: "Login" }).click();

        expect(page.getByText("You logged into a secure area!")).toBeVisible();

        await page.locator(`a[href="/logout"]`).click();
        expect(page.getByText("You logged out of the secure area!"));
    });
});
