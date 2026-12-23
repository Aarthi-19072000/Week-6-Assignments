import { test, expect } from "@playwright/test";

//We are using this test.use annotation to retrieve already saved data
test.describe("Valid session of SF Storage", () => {

    test.use({ storageState: "LoginData/sf-storage.json" });
    test.only("In the SF module", async ({ page }) => {

        await page.goto("https://orgfarm-9bfd367051-dev-ed.develop.lightning.force.com/lightning/page/home");

        await expect(page.locator("[data-aura-class='homeLanding']")).toBeVisible();
        console.log("You are in the SF home page")

        //This will slow down the test by 3X times
        test.slow()
        console.log(`Status: ${test.info().status}`);

    })
})

// Here I'm using invalid session so the test should fail and in reports we get it as passed.
test.describe("Invalid session of SF Storage", () => {

    test.use({ storageState: "LoginData/sf.json" });
    test.fail("This test will fail", async ({ page }) => {

        await page.goto("https://orgfarm-9bfd367051-dev-ed.develop.lightning.force.com/lightning/page/home");

        await expect(page).toHaveURL(/lightning.force.com/);
    })
})