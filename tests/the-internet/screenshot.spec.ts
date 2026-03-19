import { test, expect } from "@playwright/test";

test("Capture screenshot", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/context_menu");

    await page.screenshot({
        path: "screenshot-context.png",
    });
});
