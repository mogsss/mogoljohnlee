import { test, expect } from "@playwright/test";

test("home renders its portrait and featured work without runtime errors", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Building digital",
  );
  await expect(page.locator(".project-card")).toHaveCount(2);
  await expect(page.locator(".portrait-frame img")).toBeVisible();
  await page.locator(".portrait-frame img").evaluate((image) => image.decode());
  await expect(
    page.locator('a[href="https://github.com/mogsss/diskartech-frontend"]'),
  ).toBeVisible();
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("project filters and accessible detail dialog work", async ({ page }) => {
  await page.goto("projects");
  await expect(page.locator(".project-card")).toHaveCount(5);
  await page.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(2);
  await page
    .getByRole("button", { name: "View DiskarTech details", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Explore repository" }),
  ).toHaveAttribute("href", "https://github.com/mogsss/diskartech-frontend");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Web", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(3);
  await page.getByRole("button", { name: /All work/ }).click();
  await expect(page.locator(".project-card")).toHaveCount(5);
});

test("mobile menu navigates and closes after selecting a page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("navigation")).toBeHidden();
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(
    page.getByText("BS in Information Technology", { exact: true }),
  ).toBeVisible();
});

for (const width of [360, 390, 768, 1024, 1440]) {
  test(`pages fit the viewport at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["./", "projects", "about", "contact"]) {
      await page.goto(route);
      await expect(page.locator("main")).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `${route} overflows at ${width}px`).toBe(false);
    }
    if (width === 390) {
      await page.goto("./");
      await page.screenshot({
        path: "test-results/home-mobile.png",
        fullPage: true,
      });
    }
  });
}

test("direct routes and the not-found page remain navigable", async ({
  page,
}) => {
  await page.goto("contact");
  await page.reload();
  await expect(page).toHaveTitle(/Let’s Talk/);
  await expect(
    page.getByRole("link", { name: "Start a conversation" }),
  ).toHaveAttribute("href", "https://www.facebook.com/mogstechjohnlee");
  await page.goto("does-not-exist");
  await expect(
    page.getByRole("heading", { name: /A little off track/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back home" }).click();
  await expect(page).toHaveTitle(/Web & Mobile Developer/);
});
