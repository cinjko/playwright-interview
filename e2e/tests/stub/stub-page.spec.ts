import { test, expect } from "@playwright/test";

test.describe("Stub page", () => {
  test("shows the placeholder", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle("Coming soon");
    await expect(
      page.getByRole("heading", { name: "Coming soon" }),
    ).toBeVisible();
    await expect(page.getByText("This page is a placeholder.")).toBeVisible();
  });
});
