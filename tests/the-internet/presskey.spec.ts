import { test, expect } from "@playwright/test";

test("Press Keys", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/key_presses");
    await page.keyboard.press("Enter");
    expect(page.locator("#result")).toHaveText("You entered: ENTER");
});
