import assert from "node:assert/strict";
import { copyFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { chromium } from "playwright";

import { startDevServer } from "./server.mjs";

const root = fileURLToPath(new URL("../..", import.meta.url));
const contentRoot = `${root}/src/content/blog`;
const fixtureRoot = `${root}/scripts/fixtures/blog`;
const temporaryFiles = [
  ["article-en.mdx", "__qa-reading-en.mdx"],
  ["article-es.md", "__qa-reading-es.md"],
  ["article-en-career.md", "__qa-career-en.md"],
];

test("blog stays empty without publications and renders translated Markdown/MDX fixtures safely", async () => {
  let server = await startDevServer();
  const browser = await chromium.launch({ channel: "chromium" });
  try {
    for (const locale of ["en", "es"]) {
      const path = locale === "es" ? "/es/blog/" : "/blog/";
      const index = await fetch(server.baseUrl + path).then((response) => response.text());
      assert.match(index, /No articles published yet|Todavía no publiqué artículos/);
      const feedPath = locale === "es" ? "/es/blog/rss.xml" : "/blog/rss.xml";
      const feed = await fetch(server.baseUrl + feedPath).then((response) => response.text());
      assert.match(feed, /<rss\b/);
      assert.doesNotMatch(feed, /<item>/);
    }
    const hiddenDraft = await fetch(`${server.baseUrl}/es/blog/editorial-schema-fixture/`);
    assert.equal(hiddenDraft.status, 404);

    await server.stop();
    server = null;
    for (const [source, target] of temporaryFiles) await copyFile(`${fixtureRoot}/${source}`, `${contentRoot}/${target}`);
    server = await startDevServer();

    const errors = [];
    for (const [locale, indexPath, articlePath] of [
      ["en", "/blog/", "/blog/qa-reading-fixture/"],
      ["es", "/es/blog/", "/es/blog/qa-lectura-fixture/"],
    ]) {
      const indexResponse = await fetch(server.baseUrl + indexPath);
      assert.equal(indexResponse.status, 200);
      const indexHtml = await indexResponse.text();
      assert.match(indexHtml, /qa-reading-fixture|qa-lectura-fixture/);
      assert.doesNotMatch(indexHtml, /editorial-schema-fixture/);
      assert.equal(/<nav class="blog-categories"/.test(indexHtml), locale === "en");

      for (const [width, height] of [[390, 844], [1440, 960]]) {
        for (const theme of ["dark", "light"]) {
          const context = await browser.newContext({ viewport: { width, height } });
          await context.addInitScript((savedTheme) => {
            if (sessionStorage.getItem("__qaThemeInitialized")) return;
            localStorage.setItem("mgalvan-theme", savedTheme);
            sessionStorage.setItem("__qaThemeInitialized", "true");
          }, theme);
          const page = await context.newPage();
          page.on("pageerror", (error) => errors.push(error.message));
          await page.goto(server.baseUrl + indexPath, { waitUntil: "networkidle" });
          assert.equal(await page.locator("html").getAttribute("lang"), locale);
          assert.equal(await page.locator("html").evaluate((element) => getComputedStyle(element).colorScheme), theme);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${locale} index ${width}px`);
          assert.equal(await page.locator("header.hdr .brand .mark").count(), 1);
          assert.equal(await page.locator("footer.foot .foot__w").count(), 1);
          assert.equal(await page.locator("[data-theme-toggle]").count(), 1);
          assert.equal(await page.locator(".skip").getAttribute("href"), "#main");
          assert.equal(await page.locator('.menu__links a[aria-current="location"]').count(), 1);
          assert.equal(await page.locator('.menu__links a[aria-current="location"]').getAttribute("href"), locale === "es" ? "/es/#articles" : "/#articles");
          for (const [section, id] of [["products", "projects"], ["about", "about"], ["contact", "contact"]]) {
            const expectedHome = locale === "es" ? "/es/" : "/";
            assert.equal(await page.locator(`.menu__links a[href="${expectedHome}#${id}"]`).count(), 1, `${locale} ${section} route`);
          }

          await page.goto(server.baseUrl + articlePath, { waitUntil: "networkidle" });
          assert.equal(await page.locator("html").getAttribute("lang"), locale);
          assert.equal(await page.locator("html").evaluate((element) => getComputedStyle(element).colorScheme), theme);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${locale} article ${width}px`);
          assert.equal(await page.locator("h1").count(), 1);
          assert.equal(await page.locator(".blog-toc").count(), 1);
          assert.ok(await page.locator(".blog-toc a[href^='#']").count() >= 3);
          assert.ok(await page.locator(".blog-prose h2[id], .blog-prose h3[id]").count() >= 3);
          assert.equal(await page.locator("pre.astro-code").count(), 1);
          assert.equal(await page.locator(".blog-prose blockquote").count(), 1);
          assert.equal(await page.locator(".blog-prose table").count(), 1);
          assert.equal(await page.locator(".blog-prose ul").count(), 1);
          assert.match(await page.locator(".blog-article__meta").innerText(), /1 min/);
          assert.equal(await page.locator('meta[property="article:modified_time"]').count(), 1);
          assert.equal(await page.locator('meta[property="og:type"]').getAttribute("content"), "article");
          assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"), "https://mgalvan.dev/social/og-marco-galvan-v1.png");
          assert.equal(await page.locator('link[hreflang="en"]').count(), 1);
          assert.equal(await page.locator('link[hreflang="es"]').count(), 1);
          assert.ok((await page.locator("script[type='application/ld+json']").innerText()).includes('"BlogPosting"'));
          if (locale === "en") assert.match(await page.locator(".blog-prose").innerText(), /test-only/);
          assert.equal(await page.locator("header.hdr .brand .mark").count(), 1);
          assert.equal(await page.locator("footer.foot .foot__w").count(), 1);
          assert.equal(await page.locator('.menu__links a[aria-current="location"]').getAttribute("href"), locale === "es" ? "/es/#articles" : "/#articles");

          if (width === 390) {
            const themeToggle = page.locator("[data-theme-toggle]");
            await themeToggle.click();
            const changedTheme = theme === "dark" ? "light" : "dark";
            assert.equal(await page.evaluate(() => localStorage.getItem("mgalvan-theme")), changedTheme);
            await page.locator(".menu summary").click();
            await page.locator(`.menu__links a[href="${locale === "es" ? "/es/" : "/"}#projects"]`).click();
            await page.waitForURL(`**${locale === "es" ? "/es/" : "/"}#projects`);
            await page.waitForFunction((expected) => getComputedStyle(document.documentElement).colorScheme === expected, changedTheme);
            assert.equal(await page.locator("html").evaluate((element) => getComputedStyle(element).colorScheme), changedTheme);
            assert.equal(await page.locator("header.hdr .brand .mark").count(), 1);
          }
          await context.close();
        }
      }
    }

    for (const [locale, feedPath, includedSlug, excludedSlug, count] of [
      ["en", "/blog/rss.xml", "qa-reading-fixture", "qa-lectura-fixture", 2],
      ["es", "/es/blog/rss.xml", "qa-lectura-fixture", "qa-reading-fixture", 1],
    ]) {
      const response = await fetch(server.baseUrl + feedPath);
      assert.equal(response.status, 200);
      assert.match(response.headers.get("content-type"), /application\/rss\+xml/);
      const feed = await response.text();
      assert.equal((feed.match(/<item>/g) ?? []).length, count);
      assert.match(feed, new RegExp(includedSlug));
      assert.doesNotMatch(feed, new RegExp(excludedSlug));
      assert.doesNotMatch(feed, /editorial-schema-fixture/);
      assert.match(feed, locale === "es" ? /<language>es-AR<\/language>/ : /<language>en<\/language>/);
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    if (server) await server.stop();
    for (const [, target] of temporaryFiles) await rm(`${contentRoot}/${target}`, { force: true });
  }
});
