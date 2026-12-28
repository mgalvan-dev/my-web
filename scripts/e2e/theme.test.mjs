import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";
import { startDevServer } from "./server.mjs";

test("the shared header uses the theme text color in dark and light modes", async () => {
  const server = await startDevServer();
  const browser = await chromium.launch({ channel: "chromium" });
  try {
    for (const theme of ["dark", "light"]) {
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      await context.addInitScript((savedTheme) => localStorage.setItem("mgalvan-theme", savedTheme), theme);
      const page = await context.newPage();
      await page.goto(server.baseUrl + "/", { waitUntil: "networkidle" });
      const colors = await page.evaluate(() => {
        const expected = getComputedStyle(document.documentElement).color;
        const elements = [
          document.querySelector("header .brand"),
          ...document.querySelectorAll("header .menu__links a"),
        ];
        return { expected, actual: elements.map((element) => getComputedStyle(element).color) };
      });
      assert.ok(colors.actual.length >= 6);
      assert.deepEqual([...new Set(colors.actual)], [colors.expected], `${theme} header link colors`);
      await context.close();
    }
  } finally {
    await browser.close();
    await server.stop();
  }
});

test("theme is set before first paint and persists on the bilingual Marfen journey", async () => {
  const server = await startDevServer();
  const browser = await chromium.launch({ channel: "chromium" });
  try {
    for (const [home, casePath, width] of [["/", "/work/marfen/", 1440], ["/es/", "/es/trabajos/marfen/", 390]]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, colorScheme: "light" });
      await page.addInitScript(() => {
        new MutationObserver((_, observer) => {
          const root = document.documentElement;
          if (root?.dataset.theme === "light") {
            root.dataset.themeSetInHead = String(document.body === null);
            observer.disconnect();
          }
        }).observe(document, { attributes: true, childList: true, subtree: true });
        addEventListener("pageswap", (event) => {
          sessionStorage.setItem("qa-view-transition", String(Boolean(event.viewTransition)));
        });
      });
      await page.goto(server.baseUrl + home);
      assert.equal(await page.locator("html").evaluate((root) => getComputedStyle(root).colorScheme), "dark");
      const toggle = page.locator("[data-theme-toggle]");
      await toggle.focus();
      await page.keyboard.press("Space");
      assert.equal(await toggle.getAttribute("aria-pressed"), "true");
      assert.equal(await page.evaluate(() => localStorage.getItem("mgalvan-theme")), "light");
      await page.reload();
      assert.equal(await toggle.getAttribute("aria-pressed"), "true");
      await page.locator(`.work__links a[href="${casePath}"]`).click();
      await page.waitForURL(server.baseUrl + casePath);
      assert.equal(await page.locator("html").getAttribute("data-theme-set-in-head"), "true");
      assert.equal(await page.locator("html").evaluate((root) => getComputedStyle(root).colorScheme), "light");
      assert.equal(await page.evaluate(() => sessionStorage.getItem("qa-view-transition")), "true");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      await toggle.focus();
      await page.keyboard.press("Space");
      assert.equal(await toggle.getAttribute("aria-pressed"), "false");
      await page.close();
    }
  } finally {
    await browser.close();
    await server.stop();
  }
});
