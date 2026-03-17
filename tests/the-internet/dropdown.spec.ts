import { test, expect } from "@playwright/test";

test.describe("Dropdown", async () => {
    test("Option 1 ", async ({ page }) => {
        await page.goto("https://the-internet.herokuapp.com/dropdown");

        await page.locator("#dropdown").selectOption({ label: "Option 1" });
        expect(page.locator("#dropdown > option:checked")).toHaveText("Option 1");
    });

    test("Option 2 ", async ({ page }) => {
        await page.goto("https://the-internet.herokuapp.com/dropdown");

        await page.locator("#dropdown").selectOption({ label: "Option 2" });
        expect(page.locator("#dropdown > option:checked")).toHaveText("Option 2");
    });
});

test("dropdown with multiple options", async ({ page }) => {
    await page.goto("https://output.jsbin.com/osebed/2");

    await page.locator("#fruits").selectOption(["apple", "banana"]);
    expect(page.locator("#fruits > option:checked")).toHaveText(["Banana", "Apple"]);

    await page.locator("#fruits").selectOption([]);
    expect(page.locator("#fruits > option:checked")).toHaveText([]);
});
