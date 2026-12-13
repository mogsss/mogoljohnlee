import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";

test("mobile navigation motion reverses cleanly and closed links stay inert", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("contact");
  const button = page.locator(".menu-toggle");
  const nav = page.locator("#navigation");
  await expect(nav).toHaveAttribute("inert", "");
  await button.click();
  await expect(nav).not.toHaveAttribute("inert", "");
  await expect(nav).toHaveCSS("transition-duration", "0.16s, 0.22s, 0s");
  await button.click();
  await expect(nav).toHaveAttribute("inert", "");
  await button.click();
  await expect(nav).toHaveCSS("opacity", "1");
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.screenshot({
    path: "test-results/animated-navigation-mobile.png",
  });
  await page.keyboard.press("Escape");
  await expect(nav).toBeHidden();
  await expect(nav).toHaveCSS("transition-duration", "0s");
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(nav).toHaveCSS("transition-duration", "0s");
  await expect(nav).toHaveCSS("opacity", "1");
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(nav).toBeVisible();
  await expect(nav).not.toHaveAttribute("inert", "");
});

test("navigation respects reduced motion without delayed hiding", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("contact");
  const button = page.locator(".menu-toggle");
  await button.click();
  await expect(page.locator("#navigation")).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await button.click();
  await expect(page.locator("#navigation")).toBeHidden();
  await expect(page.locator(".navigation-backdrop")).toHaveCSS(
    "transition-delay",
    "0s",
  );
});

for (const width of [390, 1440]) {
  test(`theme reveal starts at its button and handles rapid clicks at ${width}px`, async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({
      colorScheme: "dark",
      reducedMotion: "no-preference",
    });
    await page.addInitScript(() => {
      window.themeReveals = [];
      const animate = Element.prototype.animate;
      Element.prototype.animate = function (frames, options) {
        if (options?.pseudoElement === "::view-transition-new(root)")
          window.themeReveals.push({ frames, options });
        return animate.call(this, frames, options);
      };
    });
    await page.goto("contact");
    const button = page.locator(".theme-toggle");
    const bounds = await button.boundingBox();
    await button.click();
    await expect
      .poll(() => page.evaluate(() => window.themeReveals.length))
      .toBe(1);
    const reveal = await page.evaluate(() => window.themeReveals[0]);
    expect(reveal.frames.clipPath[0]).toBe(
      `circle(0px at ${bounds.x + bounds.width / 2}px ${bounds.y + bounds.height / 2}px)`,
    );
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await button.click();
    await button.click();
    await button.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator(".theme-sun")).toHaveCSS("opacity", "1");
    expect(
      await page.evaluate(() => localStorage.getItem("portfolio-theme")),
    ).toBe("dark");
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            document
              .getAnimations()
              .filter(
                (animation) =>
                  animation.effect?.pseudoElement ===
                  "::view-transition-new(root)",
              ).length,
        ),
      )
      .toBe(0);
    expect(errors).toEqual([]);
  });
}

test("theme switching stays instant for reduced motion, keyboard, and unsupported browsers", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.addInitScript(() => {
    window.themeTransitionCount = 0;
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      window.themeTransitionCount++;
      return start(...args);
    };
  });
  await page.goto("contact");
  const button = page.locator(".theme-toggle");
  await button.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => window.themeTransitionCount)).toBe(0);
  await expect(button).toHaveAttribute("data-instant", "true");
  await page.evaluate(() => {
    document.startViewTransition = undefined;
  });
  await button.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator(".theme-moon")).toHaveCSS("opacity", "1");
});

test("home highlights open the right About section and contact offers Facebook", async ({
  page,
}) => {
  await page.goto("./");
  await page
    .locator(
      '.highlights-list a[href="/mogoljohnlee/about#experience-heading"]',
    )
    .click();
  await expect(page).toHaveURL(/about#experience-heading$/);
  const heading = page.locator("#experience-heading");
  await expect(heading).toBeInViewport();
  const top = await heading.evaluate(
    (element) => element.getBoundingClientRect().top,
  );
  expect(top).toBeGreaterThanOrEqual(88);
  await page.goto("contact");
  await expect(page.getByRole("link", { name: /Email me/ })).toHaveAttribute(
    "href",
    "mailto:mogoljohnlee@gmail.com",
  );
  await expect(
    page.getByRole("link", { name: /Message me.*Connect on Facebook/ }),
  ).toHaveAttribute("href", "https://www.facebook.com/ugh.mogs/");
});

test("slow portrait requests never hold back the hero text", async ({
  page,
}) => {
  await page.route("**/john-lee-cutout-v2-*.png", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    await route.abort();
  });
  await page.goto("./", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".hero h1")).toHaveCSS("opacity", "1", {
    timeout: 2600,
  });
  await expect(page.locator(".hero-actions")).toHaveCSS("opacity", "1", {
    timeout: 1000,
  });
});

test("portfolio entrances run once and keyboard navigation settles motion", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.motionEntrances = [];
    const original = Element.prototype.animate;
    Element.prototype.animate = function (...args) {
      window.motionEntrances.push(this.className || this.tagName);
      return original.apply(this, args);
    };
  });
  await page.goto("./");
  await expect
    .poll(() =>
      page.evaluate(() => window.motionEntrances.includes("hero-portrait")),
    )
    .toBe(true);
  await page.keyboard.press("Tab");
  await expect
    .poll(() =>
      page
        .locator(".hero")
        .evaluate((hero) => hero.getAnimations({ subtree: true }).length),
    )
    .toBe(0);
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Home", exact: true })
    .click();
  expect(
    await page.evaluate(
      () =>
        window.motionEntrances.filter((name) => name === "hero-portrait")
          .length,
    ),
  ).toBe(1);
});

test("reduced motion skips portfolio entrances and keeps content visible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await expect(page.locator(".hero h1")).toHaveCSS("opacity", "1");
  await expect(page.locator(".hero-portrait")).toHaveCSS("transform", "none");
  await page.locator(".project-grid").scrollIntoViewIfNeeded();
  await expect(page.locator(".project-grid")).toHaveCSS("opacity", "1");
  expect(
    await page
      .locator("#main")
      .evaluate((main) => main.getAnimations({ subtree: true }).length),
  ).toBe(0);
});

test("home renders its portrait and featured work without runtime errors", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("./");
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "John Lee",
  );
  await expect(page.locator(".project-card")).toHaveCount(2);
  await expect(page.locator(".portrait-frame img")).toBeVisible();
  await page.locator(".portrait-frame img").evaluate((image) => image.decode());
  await expect(
    page.locator('a[href="https://diskartech.world"]'),
  ).toBeVisible();
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
  });
  expect(errors).toEqual([]);
});

test("project filters and accessible detail dialog work", async ({ page }) => {
  await page.goto("projects");
  await expect(page.locator(".project-card")).toHaveCount(2);
  await page.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await page
    .getByRole("button", { name: "View DiskarTech details", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Visit website", exact: true }),
  ).toHaveAttribute("href", "https://diskartech.world");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Web", exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(1);
  await page.getByRole("button", { name: /All projects/ }).click();
  await expect(page.locator(".project-card")).toHaveCount(2);
});

test("mobile menu navigates and closes after selecting a page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation")).toBeVisible();
  await page.getByRole("link", { name: "Projects", exact: true }).click();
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

for (const width of [390, 820]) {
  test(`navigation dismisses with Escape, outside click, and keyboard at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("./");
    const toggle = page.getByRole("button", { name: "Open menu" });
    const navigation = page.getByRole("navigation", {
      name: "Main navigation",
    });
    await toggle.click();
    await page.keyboard.press("Tab");
    await expect(
      navigation.getByRole("link", { name: "Home", exact: true }),
    ).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(navigation).toBeHidden();
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.screenshot({ path: `test-results/navigation-${width}.png` });
    await page
      .getByRole("button", { name: "Close navigation menu", exact: true })
      .click({ position: { x: 10, y: 500 } });
    await expect(navigation).toBeHidden();
    await expect(toggle).toBeFocused();
    await toggle.click();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(
      navigation.getByRole("link", { name: /Let.s talk/ }),
    ).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(navigation).toBeHidden();
  });
}

test("navigation stays consistent across breakpoint changes and marks Contact active", async ({
  page,
}) => {
  await page.setViewportSize({ width: 820, height: 900 });
  await page.goto("./");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(page.getByRole("navigation")).toBeVisible();
  await expect(page.locator(".navigation-backdrop")).toBeHidden();
  await expect(page.locator(".menu-toggle")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await page
    .getByRole("navigation")
    .getByRole("link", { name: /Let.s talk/ })
    .click();
  await expect(
    page.getByRole("navigation").getByRole("link", { name: /Let.s talk/ }),
  ).toHaveAttribute("aria-current", "page");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.getByRole("navigation")).toBeHidden();
});

test("landscape navigation stays inside the visible screen", async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto("./");
  await page.getByRole("button", { name: "Open menu" }).click();
  const navigation = page.getByRole("navigation");
  const box = await navigation.boundingBox();
  expect(box.y).toBeGreaterThanOrEqual(80);
  expect(box.y + box.height).toBeLessThanOrEqual(390);
  await navigation.getByRole("link", { name: /Let.s talk/ }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

for (const width of [320, 390, 600, 768, 900, 901, 1024, 1440, 1920]) {
  test(`pages fit the viewport at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["./", "projects", "about", "contact"]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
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

test("Poppins is locally available across the interface", async ({ page }) => {
  await page.goto("./");
  const fonts = await page.evaluate(async () => {
    await document.fonts.load('500 16px "Poppins"');
    await document.fonts.load('italic 400 16px "Poppins"');
    return {
      loaded: document.fonts.check('500 16px "Poppins"'),
      heading: getComputedStyle(document.querySelector("h1")).fontFamily,
      accent: getComputedStyle(document.querySelector("h1 > span")).fontFamily,
      body: getComputedStyle(document.body).fontFamily,
    };
  });
  expect(fonts.loaded).toBe(true);
  for (const family of [fonts.heading, fonts.accent, fonts.body]) {
    expect(family).toContain("Poppins");
  }
});

test("direct-page redirects restore the renamed site path", async ({
  page,
}) => {
  await page.goto("./");
  await page.evaluate(() =>
    sessionStorage.setItem(
      "portfolio-redirect",
      "/mogoljohnlee/projects?source=direct#work",
    ),
  );
  await page.reload();
  await expect(page).toHaveURL(/\/mogoljohnlee\/projects\?source=direct#work$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Built to be",
  );
});

test("direct routes and the not-found page remain navigable", async ({
  page,
}) => {
  await page.goto("contact");
  await page.reload();
  await expect(page).toHaveTitle(/Let’s Talk/);
  await expect(
    page.getByRole("link", { name: "Start a conversation" }),
  ).toHaveAttribute("href", "https://www.facebook.com/ugh.mogs/");
  await page.goto("does-not-exist");
  await expect(
    page.getByRole("heading", { name: /A little off track/ }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back home" }).click();
  await expect(page).toHaveTitle(/Web & Mobile Developer/);
});

test("theme follows the device until a choice is saved and persists across visits", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    "content",
    "#f7faf8",
  );
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveCSS("color-scheme", "dark");
});

for (const width of [320, 900, 901, 1440]) {
  test(`both themes keep navigation and project dialogs usable at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("./");
    for (const theme of ["light", "dark"]) {
      await page
        .getByRole("button", { name: `Switch to ${theme} mode` })
        .click();
      for (const route of ["", "projects", "about", "contact"]) {
        await page.goto(`./${route}`);
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
        await expect(page.locator(".theme-toggle")).toBeInViewport();
      }
      if (width <= 900)
        await page.getByRole("button", { name: "Open menu" }).click();
      await page
        .getByRole("navigation")
        .getByRole("link", { name: "Projects", exact: true })
        .click();
      await page
        .getByRole("button", { name: "View DiskarTech details", exact: true })
        .click();
      await expect(page.getByRole("dialog")).toBeVisible();
      await page.keyboard.press("Escape");
      await page.goto("./");
      if (width === 320 || width === 1440) {
        await page.screenshot({
          path: `test-results/theme-${theme}-${width}.png`,
          fullPage: true,
        });
      }
    }
  });
}

test("interactive project previews respond to the pointer and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("projects");
  const preview = page.getByRole("button", {
    name: "View DiskarTech details",
    exact: true,
  });
  await preview.hover({ position: { x: 35, y: 35 } });
  await expect(preview).not.toHaveCSS("transform", "none");
  await page.mouse.move(0, 0);
  await expect(preview).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await preview.hover({ position: { x: 35, y: 35 } });
  await expect(preview).toHaveCSS("transform", "none");
  await preview.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await preview.focus();
  await expect(preview).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("DICT OJT cover reveals color on hover and keyboard focus", async ({
  page,
}) => {
  await page.goto("about");
  const card = page.getByRole("article", { name: "DICT Oriental Mindoro" });
  const cover = card.getByRole("button", {
    name: "Reveal color in the DICT OJT cover photo",
  });
  const image = cover.locator("img");
  await expect(card.getByText("500 hours", { exact: true })).toBeVisible();
  await expect(card.locator(".ojt-gallery a")).toHaveCount(4);
  await card.scrollIntoViewIfNeeded();
  await image.evaluate((image) => image.decode());
  await expect(image).toHaveCSS("filter", "grayscale(1)");
  await cover.hover();
  await expect(image).toHaveCSS("filter", "grayscale(0)");
  await page.mouse.move(0, 0);
  await expect(image).toHaveCSS("filter", "grayscale(1)");
  await cover.focus();
  await expect(image).toHaveCSS("filter", "grayscale(0)");
  await card.screenshot({ path: "test-results/ojt-desktop.png" });
  const photoLink = card.getByRole("link", {
    name: "View activity documentation photo",
    exact: true,
  });
  await photoLink.click();
  const viewer = page.getByRole("dialog", {
    name: "Activity documentation",
    exact: true,
  });
  await expect(viewer).toBeVisible();
  await viewer.getByRole("button", { name: "Next OJT photo" }).click();
  await expect(page.getByRole("dialog")).toHaveAccessibleName(
    "Inside the computer lab",
  );
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toHaveAccessibleName(
    "At the workstation",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(photoLink).toBeFocused();
});

test("DICT OJT cover toggles color on touch without overflowing the mobile screen", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    const page = await context.newPage();
    await page.goto("about");
    const card = page.getByRole("article", { name: "DICT Oriental Mindoro" });
    const cover = card.getByRole("button", {
      name: "Reveal color in the DICT OJT cover photo",
    });
    const image = cover.locator("img");
    await cover.scrollIntoViewIfNeeded();
    await expect(image).toHaveCSS("filter", "grayscale(1)");
    await cover.tap();
    await expect(cover).toHaveAttribute("aria-pressed", "true");
    await expect(image).toHaveCSS("filter", "grayscale(0)");
    await cover.tap();
    await expect(cover).toHaveAttribute("aria-pressed", "false");
    await expect(image).toHaveCSS("filter", "grayscale(1)");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await card.screenshot({ path: "test-results/ojt-mobile.png" });
    await card
      .getByRole("link", { name: "View with the dict team photo", exact: true })
      .tap();
    await expect(page.getByRole("dialog")).toHaveAccessibleName(
      "With the DICT team",
    );
    await page.getByRole("button", { name: "Next OJT photo" }).tap();
    await expect(page.getByRole("dialog")).toHaveAccessibleName(
      "Activity documentation",
    );
    await page.getByRole("button", { name: "Close OJT photo viewer" }).tap();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test("portraits stay in color with gallery thumbnails while main covers reveal color", async ({
  page,
}) => {
  await page.goto("./");
  const checkReveal = async (container) => {
    await page.mouse.move(0, 0);
    await page.evaluate(() => document.activeElement?.blur());
    await container.scrollIntoViewIfNeeded();
    const image = container.locator("img").first();
    await image.evaluate((image) => image.decode());
    await expect(image).toHaveCSS("filter", "grayscale(1)");
    await container.hover();
    await expect(image).toHaveCSS("filter", "grayscale(0)");
    await page.mouse.move(0, 0);
    await container.focus();
    await expect(image).toHaveCSS("filter", "grayscale(0)");
  };
  await expect(page.locator(".portrait-frame img")).toHaveCSS("filter", "none");
  await page.goto("about");
  await expect(page.locator(".about-photo img")).toHaveCSS("filter", "none");
  await checkReveal(page.locator(".achievement-photo").first());
  const hackCover = page.getByRole("link", {
    name: "View Hack4Gov MIMAROPA event photo (opens in a new tab)",
    exact: true,
  });
  await expect(hackCover.locator("img")).toHaveAttribute(
    "src",
    /hack4gov-competition-cover/,
  );
  await checkReveal(hackCover);
  for (const image of await page
    .locator(".achievement-gallery img, .ojt-gallery img")
    .all()) {
    await expect(image).toHaveCSS("filter", "none");
  }
});

test("direct About fallback fetches a fresh app shell and legacy cover URLs stay available", async ({
  page,
  request,
}) => {
  const fallback = await readFile("public/404.html", "utf8");
  const rootRequests = [];
  page.on("request", (request) => {
    if (request.isNavigationRequest()) rootRequests.push(request.url());
  });
  await page.route("**/mogoljohnlee/about?source=fallback", (route) =>
    route.fulfill({ status: 404, contentType: "text/html", body: fallback }),
  );
  await page.goto("about?source=fallback#ojt");
  await expect(
    page.getByRole("heading", { name: "DICT Oriental Mindoro", exact: true }),
  ).toBeAttached();
  await expect(page).toHaveURL(/about\?source=fallback#ojt$/);
  expect(
    rootRequests.some((url) => /\/mogoljohnlee\/\?refresh=\d+/.test(url)),
  ).toBe(true);
  const legacyCover = await request.get("assets/hack4gov-team-C1_5iD0i.jpg");
  expect(legacyCover.ok()).toBe(true);
  expect(legacyCover.headers()["content-type"]).toContain("image/jpeg");
});
