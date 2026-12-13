import { test, expect } from "@playwright/test";

async function servePublishedOrigin(page) {
  await page.route(
    "https://mogsss.github.io/mogoljohnlee/**",
    async (route) => {
      const url = new URL(route.request().url());
      const response = await page.request.get(
        `http://127.0.0.1:4173${url.pathname}${url.search}`,
      );
      await route.fulfill({ response });
    },
  );
}

test("public visit badge stays shared across routes and theme changes at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await servePublishedOrigin(page);
  let requests = 0;
  await page.route("https://hits.sh/**", async (route) => {
    requests++;
    await route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="20"><text x="0" y="15">Visits 123</text></svg>',
    });
  });
  await page.goto("https://mogsss.github.io/mogoljohnlee/contact");
  const image = page.getByRole("img", { name: "Total portfolio visits" });
  await image.evaluate((element) => element.decode());
  await page.locator(".visitor-counter").scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: /Switch to .* mode/ }).click();
  await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await expect(page).toHaveURL(/projects$/);
  expect(requests).toBe(1);
});

test("counter service failures show an honest fallback", async ({ page }) => {
  await servePublishedOrigin(page);
  await page.route("https://hits.sh/**", (route) => route.abort());
  await page.goto("https://mogsss.github.io/mogoljohnlee/contact");
  await expect(
    page.getByText("Visits unavailable", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("img", { name: "Total portfolio visits" }),
  ).toHaveCount(0);
});

test("localhost previews never request the public counter", async ({
  page,
}) => {
  let requests = 0;
  await page.route("https://hits.sh/**", (route) => {
    requests++;
    return route.abort();
  });
  await page.goto("contact");
  await expect(page.locator(".visitor-counter")).toHaveCount(0);
  expect(requests).toBe(0);
});
