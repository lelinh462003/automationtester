import { test, expect } from "@playwright/test";

test("Frame", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/nested_frames");

    const leftFrame = page.frameLocator('frame[name="frame-top"]').frameLocator('frame[name="frame-left"]');
    expect(leftFrame.locator("body")).toHaveText("LEFT");

    const middleFrame = page.frameLocator('frame[name="frame-top"]').frameLocator('frame[name="frame-middle"]');
    expect(middleFrame.locator("#content")).toHaveText("MIDDLE");

    const rightFrame = page.frameLocator('frame[name="frame-top"]').frameLocator('frame[name="frame-right"]');
    expect(rightFrame.locator("body")).toHaveText("RIGHT");

    const bottomFrame = page.frameLocator('frame[name="frame-bottom"]');
    expect(bottomFrame.locator("body")).toHaveText("BOTTOM");
});
