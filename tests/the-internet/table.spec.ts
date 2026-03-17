import { test, expect } from "@playwright/test";
import { lstatSync } from "node:fs";

test.describe("Web Table", () => {
    let tableData: { firstName: string; lastName: string; due: string }[];

    test.beforeEach(async ({ page }) => {
        await page.goto("https://the-internet.herokuapp.com/tables");

        const table = await page.locator("#table1");

        const rows = await table.locator("tbody tr");

        tableData = await rows.evaluateAll((rows) => {
            return rows.map((row) => {
                const cells = row.querySelectorAll("td");
                return {
                    firstName: cells[1].innerText,
                    lastName: cells[0].innerText,
                    due: cells[3].innerText.replace("$", ""),
                };
            });
        });
    });

    //sort giảm dần
    test("verify fullname of max due person", async () => {
        //find the max due value
    });
});
