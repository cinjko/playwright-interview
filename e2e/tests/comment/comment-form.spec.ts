import { test, expect } from "@playwright/test";

test.describe("Comment form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/comment");
  });

  test("sends a comment and clears the fields", async ({ page }) => {
    const username = page.locator(".form-contro").first();
    const comment = page.locator(".form-control").last();

    await username.fill("john");
    await comment.fill("Nice article!");
    await page.locator(".btn").click();

    await expect(page.getByRole("status")).toHaveText(
      "Your comment has been sent successfully.",
    );
    await expect(username).toHaveValue("");
    await expect(comment).toHaveValue("");
  });
});
