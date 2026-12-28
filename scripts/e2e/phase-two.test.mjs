import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";

import { CASE_PATHS, HOME_ROUTES } from "../fixtures/studio-contract.mjs";
import { startDevServer } from "./server.mjs";

test("Phase 2 profile, product explorer, and Marfen case stay usable in both locales and themes", async () => {
  const server = await startDevServer();
  const browser = await chromium.launch();
  try {
    for (const route of HOME_ROUTES) {
      for (const width of [390, 768, 1440]) {
        for (const theme of ["dark", "light"]) {
          const context = await browser.newContext({
            viewport: { width, height: width < 600 ? 844 : width < 1000 ? 900 : 960 },
            reducedMotion: "no-preference",
          });
          await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (request) => request.abort());
          await context.addInitScript((savedTheme) => localStorage.setItem("mgalvan-theme", savedTheme), theme);
          const page = await context.newPage();
          const errors = [];
          page.on("pageerror", (error) => errors.push(error.message));
          await page.goto(server.baseUrl + route.path, { waitUntil: "networkidle" });

          assert.equal(await page.locator("html").evaluate((root) => getComputedStyle(root).colorScheme), theme, `${route.lang} ${width}px ${theme}`);
          assert.equal(await page.locator(".who__experience-item").count(), 2, `${route.lang} ${width}px`);
          assert.match(await page.locator(".who__experience").innerText(), /Dam Squad/);
          assert.match(await page.locator(".who__experience").innerText(), /Full Stack Software Engineer/);
          assert.match(await page.locator(".who__experience").innerText(), /November 2025|noviembre de 2025/);
          assert.match(await page.locator(".who__experience").innerText(), /Marfen/);
          assert.deepEqual(
            await page.locator(".socials a[target=_blank]").allTextContents().then((items) => items.map((label) => label.trim())),
            ["LinkedIn ↗", "GitHub ↗", "X ↗"],
          );

          if (width === 1440 && theme === "dark") {
            await page.locator("[data-work]").scrollIntoViewIfNeeded();
            const explorer = page.locator("[data-shots]");
            assert.equal(await explorer.getAttribute("data-step"), "0");
            await page.locator(".step").nth(1).click();
            await page.waitForFunction(() => document.querySelector("[data-shots]")?.getAttribute("data-step") === "1");
            assert.equal(await explorer.getAttribute("data-step"), "1");
            assert.equal(await page.locator(".step").nth(1).getAttribute("aria-current"), "step");
          }
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${route.lang} ${width}px`);
          assert.deepEqual(errors, [], `${route.lang} ${width}px ${theme}`);
          await context.close();
        }
      }
    }

    for (const route of HOME_ROUTES) {
      for (const width of [390, 1440]) {
        const context = await browser.newContext({ viewport: { width, height: width < 600 ? 844 : 960 } });
        await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (request) => request.abort());
        const page = await context.newPage();
        await page.goto(server.baseUrl + CASE_PATHS[route.lang], { waitUntil: "networkidle" });
        assert.match(await page.locator("h1").innerText(), /^Marfen\./);
        assert.match(await page.locator("#ctx-title").innerText(), /operación|business needs/i);
        assert.match(await page.locator(".cs-prose").first().innerText(), /familia|family-run shop/i);
        assert.equal(await page.locator(".cs-list--eng article").count(), 6);
        const disclaimer = await page.locator(".notice").innerText();
        assert.match(disclaimer, /datos sintéticos|synthetic data/i);
        assert.match(disclaimer, /future functionality|funcionalidades futuras/i);
        assert.equal(await page.locator('a[href="https://marfen.com.ar/"]').count(), 1);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${route.lang} ${width}px`);
        await context.close();
      }
    }
  } finally {
    await browser.close();
    await server.stop();
  }
});

test("native view transitions do not throw during repeated home and case navigations", async () => {
  const server = await startDevServer();
  const browser = await chromium.launch({ channel: "chromium" });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const transitionErrors = [];
    page.on("console", (message) => {
      if (message.type() === "error" && /InvalidStateError|ViewTransition|transition was aborted/i.test(message.text())) {
        transitionErrors.push(message.text());
      }
    });
    page.on("pageerror", (error) => {
      if (/InvalidStateError|ViewTransition|transition was aborted/i.test(error.message)) transitionErrors.push(error.message);
    });
    for (const path of ["/", "/work/marfen/", "/es/", "/es/trabajos/marfen/"]) {
      await page.goto(server.baseUrl + path);
    }
    assert.deepEqual(transitionErrors, []);
  } finally {
    await browser.close();
    await server.stop();
  }
});
