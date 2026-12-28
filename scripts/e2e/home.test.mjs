import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, describe, test } from "node:test";
import { chromium } from "playwright";

import { CASE_PATHS, HOME_ROUTES, PUBLIC_ROUTES, PARTNERSHIP_ROUTES, SERVICE_ROUTES } from "../fixtures/studio-contract.mjs";
import { CONTACT_TOPIC_IDS, SERVICE_IDS } from "../../src/data/service-ids.mjs";
import { startDevServer } from "./server.mjs";

const dictionaries = {
  en: JSON.parse(await readFile(new URL("../../src/dictionaries/en.json", import.meta.url), "utf8")),
  es: JSON.parse(await readFile(new URL("../../src/dictionaries/es.json", import.meta.url), "utf8")),
};

const lead = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  company: "Acme",
  message: "Necesito automatizar la carga de pedidos de mis clientes.",
};

let server;
let browser;

before(async () => {
  server = await startDevServer();
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.stop();
});

const openPage = async (path, { width = 1280, height = 900, javaScriptEnabled = true } = {}) => {
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion: "reduce",
    javaScriptEnabled,
  });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  if (javaScriptEnabled) {
    await context.addInitScript(() => {
      window.__analytics = [];
      window.va = (...call) => window.__analytics.push(call);
      window.addEventListener("click", (event) => {
        const link = event.target instanceof Element ? event.target.closest("a") : null;
        if (link && (link.protocol === "mailto:" || link.target === "_blank")) event.preventDefault();
      });
    });
  }
  const page = await context.newPage();
  const actionRequests = [];
  page.on("request", (request) => {
    if (request.url().includes("/_actions/contact")) actionRequests.push(request);
  });
  const response = await page.goto(server.baseUrl + path, { waitUntil: "networkidle" });
  return { page, context, actionRequests, response };
};

const analyticsEvents = (page) =>
  page.evaluate(() =>
    window.__analytics
      .filter(([type]) => type === "event")
      .map(([, event]) => ({ name: event.name, data: event.data })),
  );

const captureSuccessResponse = async () => {
  const body = new FormData();
  for (const [key, value] of Object.entries({
    ...lead,
    locale: "es",
    submissionId: "3f1c2a7e-8b4d-4c1a-9e2f-6d5b4a3c2b1a",
    website: "automated-check",
  })) {
    body.append(key, value);
  }
  const response = await fetch(`${server.baseUrl}/_actions/contact/`, {
    method: "POST",
    headers: { Origin: server.baseUrl },
    body,
  });
  assert.equal(response.status, 200);
  return {
    status: response.status,
    contentType: response.headers.get("content-type") ?? "application/json",
    body: await response.text(),
  };
};

const waitForState = (page, state) =>
  page.waitForFunction((expected) => document.querySelector("#contact-form")?.dataset.state === expected, state);

const fillLead = async (page, overrides = {}) => {
  const values = { ...lead, ...overrides };
  await page.fill("#name", values.name);
  await page.fill("#email", values.email);
  await page.fill("#company", values.company);
  await page.fill("#message", values.message);
};

describe("navigation", () => {
  test("web hero stages wireframe, design and responsive states and rests on the finished composition", async () => {
    for (const width of [375, 1280]) {
      const reduced = await openPage("/es/servicios/desarrollo-web/", { width });
      const wireOpacity = await reduced.page.locator(".web-hero__wire").evaluate((element) => getComputedStyle(element).opacity);
      const phoneWireOpacity = await reduced.page.locator(".web-hero__phone-wire").evaluate((element) => getComputedStyle(element).opacity);
      assert.equal(wireOpacity, "0");
      assert.equal(phoneWireOpacity, "0");
      assert.equal(await reduced.page.locator(".web-hero__phone").evaluate((element) => getComputedStyle(element).animationName), "none");
      await reduced.context.close();
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(`${server.baseUrl}/es/servicios/desarrollo-web/`);
      const names = await page.evaluate(() => ["wire", "phone-wire", "phone", "design", "cta"].map((part) => getComputedStyle(document.querySelector(`.web-hero__${part}`)).animationName));
      assert.deepEqual(names, ["web-wire", "web-wire", "web-pop-in", "web-rise", "web-grow-x"]);
      assert.equal(await page.locator(".web-hero__dot").count(), 3);
      await context.close();
    }
  });
  test("the evidence stage pins, holds each chapter and never overlaps its frames", async () => {
    const viewports = [{ width: 1440, height: 900 }, { width: 1280, height: 720 }, { width: 390, height: 844 }];
    for (const lang of ["es", "en"]) {
      const path = lang === "es" ? "/es/servicios/desarrollo-web/" : "/services/web-development/";
      for (const viewport of viewports) {
        const context = await browser.newContext({ viewport, reducedMotion: "no-preference" });
        const page = await context.newPage();
        await page.goto(`${server.baseUrl}${path}`, { waitUntil: "networkidle" });
        const stage = page.locator("[data-web-stage]");
        assert.equal(await stage.evaluate((element) => element.classList.contains("is-live")), true);
        const at = async (fraction) => {
          await stage.evaluate((element, f) => {
            const top = parseFloat(element.style.getPropertyValue("--top"));
            const run = parseFloat(element.style.getPropertyValue("--run"));
            scrollTo({ top: scrollY + element.getBoundingClientRect().top - top + f * run, behavior: "instant" });
          }, fraction);
          await page.waitForTimeout(1100);
          return stage.evaluate((element) => {
            const rect = (selector) => element.querySelector(selector).getBoundingClientRect();
            const browserRect = rect(".web-browser");
            const phoneRect = rect(".web-phone");
            const railRect = rect(".web-stage__rail");
            const stickyRect = rect("[data-web-sticky]");
            const overlap = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
            return {
              s: Number(element.style.getPropertyValue("--s")),
              chapter: element.dataset.chapter,
              stickyTop: Math.round(stickyRect.top),
              stickyHeight: Math.round(stickyRect.height),
              overlaps: overlap(browserRect, phoneRect) || overlap(browserRect, railRect) || overlap(phoneRect, railRect),
              browserTransform: getComputedStyle(element.querySelector(".web-browser__view img")).transform,
              phoneTransform: getComputedStyle(element.querySelector(".web-phone__view img")).transform,
            };
          });
        };
        const first = await at(0.02);
        const stillFirst = await at(0.12);
        const transition = await at(0.2);
        const second = await at(0.3);
        const stillSecond = await at(0.45);
        await stage.evaluate((element) => {
          const top = parseFloat(element.style.getPropertyValue("--top"));
          const run = parseFloat(element.style.getPropertyValue("--run"));
          scrollTo({ top: scrollY + element.getBoundingClientRect().top - top + 0.98 * run, behavior: "instant" });
        });
        await page.waitForTimeout(80);
        const easing = await stage.evaluate((element) => Number(element.style.getPropertyValue("--s")));
        assert.ok(easing > stillSecond.s && easing < 1, `${viewport.width} follows smoothly, got ${easing}`);
        const last = await at(0.98);
        const label = `${lang} ${viewport.width}`;
        assert.equal(first.s, 0, label);
        assert.equal(stillFirst.s, 0, label);
        assert.ok(transition.s > 0 && transition.s < 0.333, `${label} ${JSON.stringify(transition)}`);
        assert.ok(Math.abs(second.s - 1 / 3) < 0.005 && Math.abs(stillSecond.s - 1 / 3) < 0.005, label);
        assert.equal(last.s, 1, label);
        assert.equal(last.chapter, "3");
        assert.equal(stillFirst.stickyTop, second.stickyTop, label);
        assert.ok(second.stickyHeight <= viewport.height, `${label} sticky ${second.stickyHeight}`);
        assert.ok(second.stickyTop >= 0, label);
        for (const reading of [first, transition, second, last]) assert.equal(reading.overlaps, false, `${label} ${JSON.stringify(reading)}`);
        assert.notEqual(second.phoneTransform, "none", label);
        if (viewport.width < 800) assert.equal(second.browserTransform, "none", label);
        else assert.notEqual(second.browserTransform, "none", label);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), true, label);
        await context.close();
      }
      const staticPage = await openPage(path, { javaScriptEnabled: false });
      assert.equal(await staticPage.page.locator("[data-web-stage]").evaluate((element) => element.classList.contains("is-live")), false);
      assert.equal(await staticPage.page.locator(".web-browser__view img").evaluate((element) => getComputedStyle(element).transform), "none");
      assert.equal(await staticPage.page.locator(".web-aspects li").count(), 6);
      await staticPage.context.close();
      const reducedPage = await openPage(path);
      assert.equal(await reducedPage.page.locator("[data-web-stage]").evaluate((element) => element.classList.contains("is-live")), false);
      await reducedPage.context.close();
    }
  });
  test("web methodology uses four distinct functional illustrations that animate once on entry", async () => {
    const staticPage = await openPage("/services/web-development/", { javaScriptEnabled: false });
    const markup = await staticPage.page.locator(".web-process__icon").evaluateAll((icons) => icons.map((icon) => icon.innerHTML));
    assert.equal(markup.length, 4);
    assert.equal(new Set(markup).size, 4);
    assert.equal(await staticPage.page.locator(".web-process li svg[aria-hidden=\"true\"]").count(), 4);
    await staticPage.context.close();
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
    const page = await context.newPage();
    await page.goto(`${server.baseUrl}/services/web-development/`);
    const third = page.locator(".web-process li").nth(2);
    await third.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelectorAll(".web-process li")[2]?.classList.contains("is-visible"));
    assert.equal(await third.locator(".web-process__code--1").evaluate((element) => getComputedStyle(element).animationName), "web-draw");
    await context.close();
  });
  test("web development pages preserve locale and offer editable web contact", async () => {
    for (const route of [
      { path: "/services/web-development/", home: "/", lang: "en" },
      { path: "/es/servicios/desarrollo-web/", home: "/es/", lang: "es" },
    ]) {
      const { page, context } = await openPage(route.path);
      assert.equal(await page.locator(".web-capabilities article").count(), 4);
      assert.equal(await page.locator(".web-faq details").count(), 6);
      assert.deepEqual(await page.locator(".web-proof img").evaluateAll((images) => images.map((image) => image.getAttribute("src"))), [`/studio/web-evidence-${route.lang}-desktop.webp`, `/studio/web-evidence-${route.lang}-mobile.webp`]);
      await page.locator(".web-hero a.btn").click();
      await page.waitForURL((url) => url.pathname === route.home && url.searchParams.get("service") === "web" && url.hash === "#contact");
      assert.equal(await page.locator("html").getAttribute("lang"), route.lang);
      assert.equal(await page.locator("#service").inputValue(), "web");
      await page.locator("#service").selectOption("collaboration");
      assert.equal(await page.locator("#service").inputValue(), "collaboration");
      const success = await captureSuccessResponse();
      await page.route("**/_actions/contact/**", (request) => request.fulfill(success));
      await fillLead(page);
      await page.locator('#contact-form button[type="submit"]').click();
      await waitForState(page, "success");
      await context.close();
      const noJs = await openPage(route.path, { width: 375, javaScriptEnabled: false });
      assert.equal(await noJs.page.locator(".web-proof img").count(), 2);
      assert.equal(await noJs.page.locator(".web-aspects li").count(), 6);
      await noJs.page.locator(".web-hero a.btn").click();
      assert.equal(await noJs.page.locator('#contact a[href^="mailto:"]').first().isVisible(), true);
      await noJs.context.close();
    }
  });
  test("automation illustrations have distinct static scenes and respect reduced motion", async () => {
    for (const width of [375, 1280]) {
      const staticPage = await openPage("/es/servicios/automatizacion-e-integraciones/", { width, javaScriptEnabled: false });
      for (const kind of ["hero", "process", "integration", "sync", "ai"]) {
        assert.equal(await staticPage.page.locator(`.visual--${kind}`).count(), 1);
      }
      assert.equal(await staticPage.page.locator(".visual__hero-result").evaluate((el) => getComputedStyle(el).animationName), "none");
      await staticPage.context.close();
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(`${server.baseUrl}/es/servicios/automatizacion-e-integraciones/`);
      const diagram = page.locator(".auto-diagram").nth(1);
      await diagram.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelectorAll(".auto-diagram")[1]?.classList.contains("is-visible"));
      assert.equal(await diagram.locator(".visual__request").evaluate((el) => getComputedStyle(el).animationName), "visual-request");
      await context.close();
    }
  });
  test("automation pulses run on entry and leave a static accessible fallback", async () => {
    for (const width of [375, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(`${server.baseUrl}/es/servicios/automatizacion-e-integraciones/`);
      assert.equal(await page.locator(".auto-flow__pulse").count(), 4);
      assert.equal(await page.locator(".auto-flow__node svg").count(), 5);
      const first = page.locator(".auto-flow li").first();
      await first.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector(".auto-flow li")?.classList.contains("is-visible"));
      const animation = await first.locator(".auto-flow__pulse").evaluate((element) => getComputedStyle(element).animationName);
      assert.equal(animation, width < 800 ? "flow-pulse-vertical" : "flow-pulse");
      assert.equal(await page.locator(".auto-flow li p").count(), 5);
      await context.close();
      const noMotion = await openPage("/es/servicios/automatizacion-e-integraciones/", { width, javaScriptEnabled: false });
      assert.equal(await noMotion.page.locator(".auto-flow__pulse").first().evaluate((element) => getComputedStyle(element).animationName), "none");
      assert.equal(await noMotion.page.locator(".auto-flow li p").count(), 5);
      assert.equal(await noMotion.page.locator(".auto-flow__node svg").count(), 5);
      await noMotion.context.close();
    }
  });
  test("automation pages lead to editable localized contact with simulated delivery", async () => {
    for (const route of [
      { path: "/services/automation-and-integrations/", home: "/", lang: "en" },
      { path: "/es/servicios/automatizacion-e-integraciones/", home: "/es/", lang: "es" },
    ]) {
      const { page, context } = await openPage(route.path);
      assert.equal(await page.locator(".auto-flow li").count(), 5);
      assert.equal(await page.locator(".auto-faq details").count(), 6);
      await page.locator(".auto-hero a.btn").click();
      await page.waitForURL((url) => url.pathname === route.home && url.searchParams.get("service") === "automation" && url.hash === "#contact");
      assert.equal(await page.locator("html").getAttribute("lang"), route.lang);
      assert.equal(await page.locator("#service").inputValue(), "automation");
      await page.locator("#service").selectOption("opportunity");
      assert.equal(await page.locator("#service").inputValue(), "opportunity");
      const success = await captureSuccessResponse();
      await page.route("**/_actions/contact/**", (request) => request.fulfill(success));
      await fillLead(page);
      await page.locator('#contact-form button[type="submit"]').click();
      await waitForState(page, "success");
      await context.close();
      const noJs = await openPage(route.path, { width: 375, javaScriptEnabled: false });
      assert.equal(await noJs.page.locator(".auto-flow li").count(), 5);
      await noJs.page.locator(".auto-hero a.btn").click();
      assert.equal(await noJs.page.locator('#contact a[href^="mailto:"]').first().isVisible(), true);
      await noJs.context.close();
    }
  });
  test("custom software illustrations retain complete static content without JavaScript or motion", async () => {
    for (const width of [375, 1280]) {
      const { page, context } = await openPage("/es/servicios/software-a-medida/", { width, javaScriptEnabled: false });
      assert.equal(await page.locator(".software-capabilities article").count(), 4);
      assert.equal(await page.locator(".sw-visual--hero .sw-piece").count(), 4);
      assert.equal(await page.locator(".sw-visual--hero .sw-piece").first().evaluate((element) => getComputedStyle(element).animationName), "none");
      assert.equal(await page.locator(".sw-visual--hero .sw-loose").first().evaluate((element) => getComputedStyle(element).opacity), "0");
      const markup = new Set();
      for (const diagram of await page.locator(".capability-diagram").all()) {
        await diagram.scrollIntoViewIfNeeded();
        assert.equal(await diagram.isVisible(), true);
        assert.equal(await diagram.locator("svg").count(), 1);
        markup.add(await diagram.innerHTML());
      }
      assert.equal(markup.size, 4);
      assert.equal(await page.locator(".software-process li").count(), 4);
      await context.close();
    }
  });
  test("custom software illustrations animate on entry and settle in their final state", async () => {
    for (const width of [375, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(`${server.baseUrl}/es/servicios/software-a-medida/`);
      assert.equal(await page.locator(".sw-visual--hero .sw-piece").first().evaluate((element) => getComputedStyle(element).animationName), "sw-gather");
      assert.equal(await page.locator(".capability-diagram.is-entering").count(), 0);
      assert.equal(await page.locator(".capability-diagram--1 .sw-newrow").evaluate((element) => getComputedStyle(element).opacity), "0");
      for (const index of [1, 2, 3, 4]) {
        const diagram = page.locator(`.capability-diagram--${index}`);
        await diagram.scrollIntoViewIfNeeded();
        await page.waitForFunction((i) => document.querySelector(`.capability-diagram--${i}`)?.classList.contains("is-entering"), index);
      }
      await page.waitForTimeout(2600);
      assert.equal(await page.locator(".capability-diagram--1 .sw-newrow").evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await page.locator(".capability-diagram--3 .sw-advance").evaluate((element) => getComputedStyle(element).transform), "none");
      assert.equal(await page.locator(".capability-diagram--4 .sw-node").first().evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await context.close();
    }
  });
  test("the footer wordmark rises on every commercial page and stays complete without motion", async () => {
    const pages = ["/", "/es/", "/work/marfen/", "/es/trabajos/marfen/", ...SERVICE_ROUTES.map((route) => route.path), ...PARTNERSHIP_ROUTES.map((route) => route.path)];
    for (const width of [375, 1280]) {
      for (const path of pages) {
        const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "no-preference" });
        const page = await context.newPage();
        await page.goto(`${server.baseUrl}${path}`);
        const wordmark = page.locator(".foot__w");
        assert.equal(await page.locator("html").getAttribute("data-footer"), "ready", path);
        assert.equal(await page.locator(".foot").evaluate((element) => element.classList.contains("is-in")), false, path);
        await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
        await page.waitForFunction(() => document.querySelector(".foot")?.classList.contains("is-in"));
        await page.waitForTimeout(1600);
        const box = await wordmark.evaluate((element) => {
          const range = document.createRange();
          range.selectNodeContents(element);
          const ink = range.getBoundingClientRect();
          return { inkLeft: ink.left, inkRight: ink.right, viewport: innerWidth, transform: getComputedStyle(element).transform };
        });
        assert.ok(box.inkLeft >= 0 && box.inkRight <= box.viewport, path);
        assert.notEqual(box.transform, "none", path);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, path);
        await context.close();
      }
    }
    for (const path of pages) {
      const { page, context } = await openPage(path, { width: 375 });
      await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
      const matrix = await page.locator(".foot__w").evaluate((element) => getComputedStyle(element).transform);
      assert.notEqual(matrix, "matrix(1, 0, 0, 1, 0, 0)", path);
      assert.equal(await page.locator(".foot__w").isVisible(), true, path);
      await context.close();
    }
    for (const path of pages) {
      const { page, context } = await openPage(path, { width: 375, javaScriptEnabled: false });
      const ty = await page.locator(".foot__w").evaluate((element) => new DOMMatrix(getComputedStyle(element).transform).f);
      assert.ok(ty >= 0 && ty < 40, path);
      await context.close();
    }
  });
  test("the Marfen chapter title never overlaps the product capture", async () => {
    for (const path of ["/es/servicios/software-a-medida/", "/services/custom-software-development/"]) {
      for (const width of [320, 375, 600, 801, 1024, 1280, 1440, 1600, 1920, 2560]) {
        const { page, context } = await openPage(path, { width });
        const result = await page.evaluate(() => {
          const range = document.createRange();
          range.selectNodeContents(document.querySelector(".software-proof h2"));
          const image = document.querySelector(".software-proof img").getBoundingClientRect();
          const clear = [...range.getClientRects()].every((box) => box.right <= image.left || box.left >= image.right || box.bottom <= image.top || box.top >= image.bottom);
          return { clear, overflow: document.documentElement.scrollWidth > innerWidth };
        });
        assert.equal(result.clear, true, `${path} ${width}`);
        assert.equal(result.overflow, false, `${path} ${width}`);
        await context.close();
      }
    }
  });
  test("the mobile chapter keeps its complete static content and the software contact intent without JavaScript or motion", async () => {
    const lit = "rgb(145, 180, 151)";
    for (const route of [
      { path: "/es/servicios/software-a-medida/", home: "/es/", title: "Aplicaciones móviles conectadas con tu negocio." },
      { path: "/services/custom-software-development/", home: "/", title: "Mobile apps connected to your business." },
    ]) {
      for (const javaScriptEnabled of [false, true]) {
        for (const width of [375, 1280]) {
          const { page, context } = await openPage(route.path, { width, javaScriptEnabled });
          const chapter = page.locator(".software-mobile");
          await chapter.scrollIntoViewIfNeeded();
          assert.equal(await chapter.locator("h2").textContent(), route.title);
          assert.equal(await chapter.locator(".software-mobile__cases li").count(), 3);
          assert.equal(await chapter.locator(".software-mobile__visual svg").count(), 1);
          assert.equal(await chapter.locator(".software-mobile__visual").isVisible(), true);
          for (const selector of [".mv-card", ".mv-row"]) {
            assert.equal(await chapter.locator(selector).evaluate((element) => getComputedStyle(element).opacity), "1", `${route.path} ${selector}`);
          }
          assert.equal(await chapter.locator(".mv-tick").evaluate((element) => getComputedStyle(element).strokeDashoffset), "0px");
          for (const led of await chapter.locator(".mv-led").all()) assert.equal(await led.evaluate((element) => getComputedStyle(element).fill), lit);
          assert.equal(await chapter.locator("a.lnk").getAttribute("href"), `${route.home}?service=software#contact`);
          assert.equal(await page.locator(".software-capabilities article").count(), 4);
          await context.close();
        }
      }
    }
  });
  test("the mobile illustration plays once on entry, from the app to the admin panel, and settles in its final state", async () => {
    for (const width of [375, 1280]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(`${server.baseUrl}/es/servicios/software-a-medida/`);
      const visual = page.locator(".software-mobile__visual");
      assert.equal(await visual.evaluate((element) => element.classList.contains("is-entering")), false);
      assert.equal(await visual.locator(".mv-card").evaluate((element) => getComputedStyle(element).opacity), "0");
      assert.equal(await visual.locator(".mv-row").evaluate((element) => getComputedStyle(element).opacity), "0");
      assert.equal(await visual.locator(".mv-led").first().evaluate((element) => getComputedStyle(element).fill), "rgb(61, 95, 72)");
      await visual.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector(".software-mobile__visual")?.classList.contains("is-entering"));
      await page.waitForTimeout(3000);
      assert.equal(await visual.locator(".mv-card").evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await visual.locator(".mv-row").evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await visual.locator(".mv-tick").evaluate((element) => getComputedStyle(element).strokeDashoffset), "0px");
      assert.equal(await visual.locator(".mv-link").first().evaluate((element) => getComputedStyle(element).strokeDashoffset), "0px");
      assert.equal(await visual.locator(".mv-led").last().evaluate((element) => getComputedStyle(element).fill), "rgb(145, 180, 151)");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await context.close();
    }
  });
  test("the mobile chapter heading, copy and illustration never overflow or overlap across resolutions", async () => {
    const sizes = [[320, 640], [375, 667], [600, 900], [768, 1024], [801, 700], [1024, 768], [1280, 600], [1440, 900], [1920, 1080], [2560, 1300]];
    for (const path of ["/es/servicios/software-a-medida/", "/services/custom-software-development/"]) {
      for (const [width, height] of sizes) {
        const { page, context } = await openPage(path, { width, height });
        const result = await page.evaluate(() => {
          const rects = (element) => {
            const range = document.createRange();
            range.selectNodeContents(element);
            return [...range.getClientRects()];
          };
          const overlap = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
          const chapter = document.querySelector(".software-mobile");
          const visual = chapter.querySelector(".software-mobile__visual").getBoundingClientRect();
          const problems = [];
          for (const element of chapter.querySelectorAll("h2, h3, p, a")) {
            const parent = element.parentElement.getBoundingClientRect();
            if (rects(element).some((box) => box.right > parent.right + 1 || box.left < parent.left - 1)) problems.push(`overflow: ${element.textContent.trim()}`);
            if (rects(element).some((box) => overlap(box, visual))) problems.push(`overlap: ${element.textContent.trim()}`);
          }
          if (visual.width < 200) problems.push(`visual too small: ${visual.width}`);
          return { problems, overflow: document.documentElement.scrollWidth > innerWidth };
        });
        assert.deepEqual(result.problems, [], `${path} ${width}x${height}`);
        assert.equal(result.overflow, false, `${path} ${width}x${height}`);
        await context.close();
      }
    }
  });
  test("both homes retain four engineering topics whose descriptions fit the panels", async () => {
    for (const { path: home, lang } of HOME_ROUTES) {
      const text = dictionaries[lang].home.engineering.items.software.text;
      for (const width of [320, 768, 1024, 1440]) {
        const { page, context } = await openPage(home, { width });
        assert.equal(await page.locator(".svc__row").count(), 4);
        await page.locator('.svc__btn[aria-controls="svc-panel-software"]').click();
        const panel = page.locator("#svc-panel-software");
        await page.waitForFunction(() => document.querySelector("#svc-panel-software")?.closest(".svc__row")?.classList.contains("is-active"));
        assert.equal(await panel.locator("p").textContent(), text);
        assert.equal(await panel.locator("p").isVisible(), true);
        const fits = await panel.evaluate((element) => {
          const box = element.getBoundingClientRect();
          const copy = element.querySelector("p").getBoundingClientRect();
          return copy.left >= box.left - 1 && copy.right <= box.right + 1 && copy.bottom <= box.bottom + 1 && box.right <= innerWidth;
        });
        assert.equal(fits, true, `${home} ${width}`);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${home} ${width}`);
        await context.close();
      }
    }
  });
  test("partnership pages link to a localized contact with an editable partnership intent and no personal data in the URL", async () => {
    for (const route of [
      { path: "/partnerships/", home: "/", lang: "en" },
      { path: "/es/colaboraciones/", home: "/es/", lang: "es" },
    ]) {
      for (const selector of [".pt-hero a.btn", ".pt-close a.btn", "header .nav-cta"]) {
        const { page, context } = await openPage(route.path);
        const hrefs = await page.locator(selector).evaluateAll((links) => links.map((link) => link.getAttribute("href")));
        assert.deepEqual(hrefs, [`${route.home}?service=partnership#contact`], `${route.path} ${selector}`);
        await context.close();
      }
      const { page, context } = await openPage(route.path);
      await page.locator(".pt-hero a.btn").click();
      await page.waitForURL((url) => url.pathname === route.home && url.searchParams.get("service") === "partnership" && url.hash === "#contact");
      assert.deepEqual([...new URL(page.url()).searchParams.keys()], ["service"]);
      assert.equal(await page.locator("html").getAttribute("lang"), route.lang);
      assert.equal(await page.locator("#service").inputValue(), "partnership");
      await page.locator("#service").selectOption("collaboration");
      assert.equal(await page.locator("#service").inputValue(), "collaboration");
      await page.locator("#service").selectOption("partnership");
      const success = await captureSuccessResponse();
      await page.route("**/_actions/contact/**", (request) => request.fulfill(success));
      await fillLead(page);
      await page.locator('#contact-form button[type="submit"]').click();
      await waitForState(page, "success");
      assert.equal(await page.locator('#contact a[href^="mailto:"]').first().isVisible(), true);
      await context.close();
      const noJs = await openPage(route.path, { width: 375, javaScriptEnabled: false });
      await noJs.page.locator(".pt-hero a.btn").click();
      assert.equal(await noJs.page.locator('#contact a[href^="mailto:"]').first().isVisible(), true);
      await noJs.context.close();
    }
  });
  test("both homes link the editorial section to the localized blog and avoid promoting partnerships", async () => {
    for (const [home, target, blog] of [["/", "/partnerships/", "/blog/"], ["/es/", "/es/colaboraciones/", "/es/blog/"]]) {
      const { page, context } = await openPage(home);
      assert.equal(await page.locator(`a[href="${target}"]`).count(), 0);
      await page.locator('header a[href="#articles"]').click();
      assert.equal(await page.locator("#articles .editorial__empty").isVisible(), true);
      assert.equal(await page.locator(`#articles a[href="${blog}"]`).count(), 1);
      assert.equal(await page.locator("#articles .editorial__list").count(), 0);
      await context.close();
      const landing = await openPage(target);
      assert.equal(landing.response.status(), 200);
      assert.equal(await landing.page.locator("h1").count(), 1);
      await landing.context.close();
    }
  });

  test("partnership illustrations retain complete static content without JavaScript or motion", async () => {
    for (const path of ["/es/colaboraciones/", "/partnerships/"]) {
      for (const width of [375, 1280]) {
        const { page, context } = await openPage(path, { width, javaScriptEnabled: false });
        assert.equal(await page.locator(".pt-modes article").count(), 4);
        assert.equal(await page.locator(".pt-stage__steps li").count(), 5);
        assert.equal(await page.locator(".pt-visual--hero .pt-result").evaluate((element) => getComputedStyle(element).animationName), "none");
        const markup = new Set();
        for (const mode of await page.locator(".pt-mode").all()) {
          await mode.scrollIntoViewIfNeeded();
          assert.equal(await mode.isVisible(), true);
          markup.add(await mode.innerHTML());
        }
        assert.equal(markup.size, 4);
        const hidden = await page.locator("[data-from]").evaluateAll((parts) => parts.filter((part) => Number(getComputedStyle(part).opacity) < 1).length);
        assert.equal(hidden, 0);
        assert.equal(await page.locator(".pt-ghost").first().evaluate((element) => getComputedStyle(element).opacity), "0");
        assert.match(await page.locator(".pt-stage__caption").innerText(), /conceptual/i);
        assert.match(await page.locator(".pt-stage__tag").innerText(), /conceptual/i);
        await context.close();
      }
    }
  });
  test("the partnership hero, modes and collaboration scene animate on a native scroll and settle in their final state", async () => {
    for (const [width, height] of [[1280, 800], [390, 844]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(`${server.baseUrl}/es/colaboraciones/`);
      assert.equal(await page.locator(".pt-design").evaluate((element) => getComputedStyle(element).animationName), "pt-in-l");
      assert.equal(await page.locator(".pt-result").evaluate((element) => getComputedStyle(element).animationName), "pt-rise");
      assert.equal(await page.locator(".pt-mode.is-visible").count(), 0);
      assert.equal(await page.locator("[data-pt-stage].is-live").count(), 1);
      assert.equal(await page.locator("[data-pt-stage]").getAttribute("data-step"), "0");
      for (let index = 0; index < 4; index += 1) {
        await page.locator(".pt-mode").nth(index).scrollIntoViewIfNeeded();
        await page.waitForFunction((i) => document.querySelectorAll(".pt-mode")[i]?.classList.contains("is-visible"), index);
      }
      await page.waitForTimeout(2800);
      assert.match(await page.locator(".pt-m2-badge").evaluate((element) => getComputedStyle(element).transform), /^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
      assert.equal(await page.locator(".pt-ring").evaluate((element) => getComputedStyle(element).strokeDashoffset), "0px");
      assert.equal(await page.locator(".pt-built--3").evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await context.close();
    }
  });
  test("the collaboration scene follows native scroll through five readable states without overlapping its text", async () => {
    const viewports = [[390, 844], [768, 1024], [1024, 768], [1280, 600], [1440, 900], [1920, 1080]];
    for (const path of ["/es/colaboraciones/", "/partnerships/"]) {
      for (const [width, height] of viewports) {
        const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "no-preference" });
        const page = await context.newPage();
        await page.goto(`${server.baseUrl}${path}`);
        const counts = [];
        for (const index of [0, 1, 2, 3, 4, 3, 2, 1, 0]) {
          await page.evaluate(([i, wide]) => {
            const item = document.querySelectorAll("[data-pt-step]")[i];
            const line = innerHeight * (wide ? 0.5 : 0.66);
            scrollTo({ top: scrollY + item.getBoundingClientRect().top - line + 6, behavior: "instant" });
          }, [index, width >= 900]);
          await page.waitForFunction((i) => document.querySelector("[data-pt-stage]")?.dataset.step === String(i), index);
          await page.waitForTimeout(120);
          const state = await page.evaluate((i) => {
            const scene = document.querySelector(".pt-stage__scene").getBoundingClientRect();
            const item = document.querySelectorAll("[data-pt-step]")[i];
            const range = document.createRange();
            range.selectNodeContents(item.querySelector("div"));
            const text = range.getBoundingClientRect();
            const disjoint = scene.right <= text.left || scene.left >= text.right || scene.bottom <= text.top || scene.top >= text.bottom;
            return {
              disjoint,
              sceneInside: scene.top >= -1 && scene.bottom <= innerHeight + 1,
              textInside: text.top >= 0 && text.bottom <= innerHeight,
              on: document.querySelectorAll("[data-from].is-on").length,
              opacity: getComputedStyle(item).opacity,
              overflow: document.documentElement.scrollWidth > innerWidth,
            };
          }, index);
          assert.equal(state.disjoint, true, `${path} ${width}x${height} step ${index} overlap`);
          assert.equal(state.sceneInside, true, `${path} ${width}x${height} step ${index} scene`);
          assert.equal(state.textInside, true, `${path} ${width}x${height} step ${index} text`);
          assert.equal(state.opacity, "1");
          assert.equal(state.overflow, false);
          counts[index] = state.on;
        }
        assert.ok(counts[0] < counts[1] && counts[1] < counts[2] && counts[2] < counts[3] && counts[3] < counts[4], `${path} ${width}x${height} ${counts}`);
        assert.equal(counts[4], await page.locator("[data-from]").count());
        await context.close();
      }
    }
  });
  test("partnership headings, columns and the hero never overflow or overlap across resolutions", async () => {
    const sizes = [[320, 640], [375, 667], [600, 900], [768, 1024], [801, 700], [1024, 768], [1280, 600], [1440, 900], [1920, 1080], [2560, 1300]];
    for (const path of ["/es/colaboraciones/", "/partnerships/"]) {
      for (const [width, height] of sizes) {
        const { page, context } = await openPage(path, { width, height });
        const result = await page.evaluate(() => {
          const rects = (element) => {
            const range = document.createRange();
            range.selectNodeContents(element);
            return [...range.getClientRects()];
          };
          const overlap = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
          const problems = [];
          for (const heading of document.querySelectorAll("main h1, main h2, main h3")) {
            const parent = heading.parentElement.getBoundingClientRect();
            if (rects(heading).some((box) => box.right > parent.right + 1 || box.left < parent.left - 1)) problems.push(`overflow: ${heading.textContent}`);
          }
          const visual = document.querySelector(".pt-hero__visual").getBoundingClientRect();
          for (const element of document.querySelectorAll(".pt-hero__copy h1, .pt-hero__copy .pt-lead, .pt-hero__copy .pt-actions")) {
            if (rects(element).some((box) => overlap(box, visual))) problems.push(`hero overlap: ${element.className || element.tagName}`);
          }
          for (const card of document.querySelectorAll(".pt-proof__cards article")) {
            const figure = card.querySelector("figure").getBoundingClientRect();
            for (const element of card.querySelectorAll(":scope > p, :scope > h3, :scope > a")) {
              if (rects(element).some((box) => overlap(box, figure))) problems.push(`evidence overlap: ${element.tagName}`);
            }
          }
          for (const article of document.querySelectorAll(".pt-modes article")) {
            const box = article.getBoundingClientRect();
            for (const element of article.querySelectorAll("h3, p")) {
              if (rects(element).some((rect) => rect.right > box.right + 1)) problems.push(`mode overflow: ${element.textContent}`);
            }
          }
          return { problems, overflow: document.documentElement.scrollWidth > innerWidth };
        });
        assert.deepEqual(result.problems, [], `${path} ${width}x${height}`);
        assert.equal(result.overflow, false, `${path} ${width}x${height}`);
        await context.close();
      }
    }
  });
  test("applied AI pages link to a localized contact with the existing ai service and no personal data in the URL", async () => {
    for (const route of [
      { path: "/services/applied-ai/", home: "/", lang: "en" },
      { path: "/es/servicios/inteligencia-artificial-aplicada/", home: "/es/", lang: "es" },
    ]) {
      for (const selector of [".ai-hero a.btn", ".ai-close a.btn", "header .nav-cta"]) {
        const { page, context } = await openPage(route.path);
        const hrefs = await page.locator(selector).evaluateAll((links) => links.map((link) => link.getAttribute("href")));
        assert.deepEqual(hrefs, [`${route.home}?service=ai#contact`], `${route.path} ${selector}`);
        await context.close();
      }
      const { page, context } = await openPage(route.path);
      await page.locator(".ai-hero a.btn").click();
      await page.waitForURL((url) => url.pathname === route.home && url.searchParams.get("service") === "ai" && url.hash === "#contact");
      assert.deepEqual([...new URL(page.url()).searchParams.keys()], ["service"]);
      assert.equal(await page.locator("html").getAttribute("lang"), route.lang);
      assert.equal(await page.locator("#service").inputValue(), "ai");
      await page.locator("#service").selectOption("collaboration");
      assert.equal(await page.locator("#service").inputValue(), "collaboration");
      await page.locator("#service").selectOption("ai");
      const success = await captureSuccessResponse();
      await page.route("**/_actions/contact/**", (request) => request.fulfill(success));
      await fillLead(page);
      await page.locator('#contact-form button[type="submit"]').click();
      await waitForState(page, "success");
      assert.equal(await page.locator('#contact a[href^="mailto:"]').first().isVisible(), true);
      await context.close();
      const noJs = await openPage(route.path, { width: 375, javaScriptEnabled: false });
      await noJs.page.locator(".ai-hero a.btn").click();
      assert.equal(await noJs.page.locator('#contact a[href^="mailto:"]').first().isVisible(), true);
      await noJs.context.close();
    }
  });
  test("applied AI illustrations retain complete static content without JavaScript or motion", async () => {
    for (const path of ["/es/servicios/inteligencia-artificial-aplicada/", "/services/applied-ai/"]) {
      for (const width of [375, 1280]) {
        const { page, context } = await openPage(path, { width, javaScriptEnabled: false });
        assert.equal(await page.locator(".ai-caps article").count(), 4);
        assert.equal(await page.locator(".ai-stage__steps li").count(), 5);
        assert.equal(await page.locator(".ai-visual--hero .ai-result").evaluate((element) => getComputedStyle(element).animationName), "none");
        const markup = new Set();
        for (const cap of await page.locator(".ai-cap").all()) {
          await cap.scrollIntoViewIfNeeded();
          assert.equal(await cap.isVisible(), true);
          markup.add(await cap.innerHTML());
        }
        assert.equal(markup.size, 4);
        const hidden = await page.locator("[data-from]").evaluateAll((parts) => parts.filter((part) => Number(getComputedStyle(part).opacity) < 1).length);
        assert.equal(hidden, 0);
        assert.equal(await page.locator(".ai-c3-cell").first().evaluate((element) => getComputedStyle(element).opacity), "1");
        assert.equal(await page.locator(".ai-c2-line").evaluate((element) => getComputedStyle(element).strokeDashoffset), "0px");
        assert.match(await page.locator(".ai-stage__caption").innerText(), /conceptual/i);
        assert.match(await page.locator(".ai-stage__tag").innerText(), /conceptual/i);
        assert.match(await page.locator(".ai-ops-tag").innerText(), /conceptual/i);
        assert.match(await page.locator(".ai-ops-figure figcaption").innerText(), /conceptual/i);
        assert.equal(await page.locator(".ai-o-out").first().evaluate((element) => getComputedStyle(element).opacity), "1");
        assert.equal(await page.locator(".ai-ops-list li").count(), 6);
        await context.close();
      }
    }
  });
  test("the applied AI hero, capabilities and system scene animate on a native scroll and settle in their final state", async () => {
    for (const [width, height] of [[1280, 800], [390, 844]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "no-preference" });
      const page = await context.newPage();
      await page.goto(`${server.baseUrl}/es/servicios/inteligencia-artificial-aplicada/`);
      assert.equal(await page.locator(".ai-result").evaluate((element) => getComputedStyle(element).animationName), "ai-in-r");
      assert.equal(await page.locator(".ai-chip--1").evaluate((element) => getComputedStyle(element).animationName), "ai-travel");
      assert.equal(await page.locator(".ai-cap.is-visible").count(), 0);
      assert.equal(await page.locator("[data-ai-stage].is-live").count(), 1);
      assert.equal(await page.locator("[data-ai-stage]").getAttribute("data-step"), "0");
      for (let index = 0; index < 4; index += 1) {
        await page.locator(".ai-cap").nth(index).scrollIntoViewIfNeeded();
        await page.waitForFunction((i) => document.querySelectorAll(".ai-cap")[i]?.classList.contains("is-visible"), index);
      }
      await page.waitForTimeout(3000);
      assert.equal(await page.locator(".ai-c2-line").evaluate((element) => getComputedStyle(element).strokeDashoffset), "0px");
      assert.equal(await page.locator(".ai-c3-cell").first().evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await page.locator(".ai-c1-used").evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await page.locator(".ai-ops.is-visible").count(), 0);
      await page.locator(".ai-ops").scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector(".ai-ops")?.classList.contains("is-visible"));
      await page.waitForTimeout(4200);
      assert.equal(await page.locator(".ai-o-out").first().evaluate((element) => getComputedStyle(element).opacity), "1");
      assert.equal(await page.locator(".ai-o-link").first().evaluate((element) => getComputedStyle(element).strokeDashoffset), "0px");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await context.close();
    }
  });
  test("the intelligent system scene follows native scroll through five readable states without overlapping its text", async () => {
    const viewports = [[390, 844], [768, 1024], [1024, 768], [1280, 600], [1440, 900], [1920, 1080]];
    for (const path of ["/es/servicios/inteligencia-artificial-aplicada/", "/services/applied-ai/"]) {
      for (const [width, height] of viewports) {
        const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "no-preference" });
        const page = await context.newPage();
        await page.goto(`${server.baseUrl}${path}`);
        const counts = [];
        for (const index of [0, 1, 2, 3, 4, 3, 2, 1, 0]) {
          await page.evaluate(([i, wide]) => {
            const item = document.querySelectorAll("[data-ai-step]")[i];
            const line = innerHeight * (wide ? 0.5 : 0.66);
            scrollTo({ top: scrollY + item.getBoundingClientRect().top - line + 6, behavior: "instant" });
          }, [index, width >= 900]);
          await page.waitForFunction((i) => document.querySelector("[data-ai-stage]")?.dataset.step === String(i), index);
          await page.waitForTimeout(120);
          const state = await page.evaluate((i) => {
            const scene = document.querySelector(".ai-stage__scene").getBoundingClientRect();
            const item = document.querySelectorAll("[data-ai-step]")[i];
            const range = document.createRange();
            range.selectNodeContents(item.querySelector("div"));
            const text = range.getBoundingClientRect();
            const disjoint = scene.right <= text.left || scene.left >= text.right || scene.bottom <= text.top || scene.top >= text.bottom;
            return {
              disjoint,
              sceneInside: scene.top >= -1 && scene.bottom <= innerHeight + 1,
              textInside: text.top >= 0 && text.bottom <= innerHeight,
              on: document.querySelectorAll("[data-from].is-on").length,
              opacity: getComputedStyle(item).opacity,
              overflow: document.documentElement.scrollWidth > innerWidth,
            };
          }, index);
          assert.equal(state.disjoint, true, `${path} ${width}x${height} step ${index} overlap`);
          assert.equal(state.sceneInside, true, `${path} ${width}x${height} step ${index} scene`);
          assert.equal(state.textInside, true, `${path} ${width}x${height} step ${index} text`);
          assert.equal(state.opacity, "1");
          assert.equal(state.overflow, false);
          counts[index] = state.on;
        }
        assert.ok(counts[0] < counts[1] && counts[1] < counts[2] && counts[2] < counts[3] && counts[3] < counts[4], `${path} ${width}x${height} ${counts}`);
        assert.equal(counts[4], await page.locator("[data-from]").count());
        await context.close();
      }
    }
  });
  test("applied AI headings, columns and the hero never overflow or overlap across resolutions", async () => {
    const sizes = [[320, 640], [375, 667], [600, 900], [768, 1024], [801, 700], [1024, 768], [1280, 600], [1440, 900], [1920, 1080], [2560, 1300]];
    for (const path of ["/es/servicios/inteligencia-artificial-aplicada/", "/services/applied-ai/"]) {
      for (const [width, height] of sizes) {
        const { page, context } = await openPage(path, { width, height });
        const result = await page.evaluate(() => {
          const rects = (element) => {
            const range = document.createRange();
            range.selectNodeContents(element);
            return [...range.getClientRects()];
          };
          const overlap = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
          const problems = [];
          for (const heading of document.querySelectorAll("main h1, main h2, main h3")) {
            const parent = heading.parentElement.getBoundingClientRect();
            if (rects(heading).some((box) => box.right > parent.right + 1 || box.left < parent.left - 1)) problems.push(`overflow: ${heading.textContent}`);
          }
          const visual = document.querySelector(".ai-hero__visual").getBoundingClientRect();
          for (const element of document.querySelectorAll(".ai-hero__copy h1, .ai-hero__copy .ai-lead, .ai-hero__copy .ai-actions")) {
            if (rects(element).some((box) => overlap(box, visual))) problems.push(`hero overlap: ${element.className || element.tagName}`);
          }
          const ops = document.querySelector(".ai-ops").getBoundingClientRect();
          for (const element of document.querySelectorAll(".ai-ops-list h3, .ai-ops-list li, .ai-ops-list p, .ai-founder h3, .ai-founder article, .ai-proof__eng")) {
            if (rects(element).some((box) => overlap(box, ops))) problems.push(`evidence overlap: ${element.tagName}`);
          }
          for (const text of document.querySelectorAll(".ai-visual--ops .ai-o-lane > text")) {
            const box = text.getBoundingClientRect();
            const chip = text.previousElementSibling?.tagName === "rect" ? text.previousElementSibling.getBoundingClientRect() : null;
            if (chip && (box.left < chip.left - 1 || box.right > chip.right + 1)) problems.push(`label overflow: ${text.textContent}`);
          }
          for (const article of document.querySelectorAll(".ai-caps article")) {
            const box = article.getBoundingClientRect();
            for (const element of article.querySelectorAll("h3, p")) {
              if (rects(element).some((rect) => rect.right > box.right + 1)) problems.push(`mode overflow: ${element.textContent}`);
            }
          }
          return { problems, overflow: document.documentElement.scrollWidth > innerWidth };
        });
        assert.deepEqual(result.problems, [], `${path} ${width}x${height}`);
        assert.equal(result.overflow, false, `${path} ${width}x${height}`);
        await context.close();
      }
    }
  });
  test("applied AI is a topic on the home and its existing landing retains related links", async () => {
    for (const [home, target] of [["/", "/services/applied-ai/"], ["/es/", "/es/servicios/inteligencia-artificial-aplicada/"]]) {
      const { page, context } = await openPage(home);
      await page.locator('[aria-controls="svc-panel-ai"]').click();
      assert.equal(await page.locator("#svc-panel-ai p").isVisible(), true);
      assert.equal(await page.locator(`a[href="${target}"]`).count(), 0);
      await context.close();
      const landing = await openPage(target);
      assert.equal(landing.response.status(), 200);
      assert.equal(await landing.page.locator("h1").count(), 1);
      for (const selector of [".ai-challenge a.lnk", ".ai-links a"]) {
        assert.ok((await landing.page.locator(selector).count()) >= 1, selector);
      }
      await landing.context.close();
    }
  });

  test("custom software pages link to localized contact with an editable service", async () => {
    for (const route of [
      { path: "/services/custom-software-development/", home: "/", lang: "en" },
      { path: "/es/servicios/software-a-medida/", home: "/es/", lang: "es" },
    ]) {
      const { page, context } = await openPage(route.path);
      await page.locator(".software-hero a.btn").click();
      await page.waitForURL((url) => url.pathname === route.home && url.searchParams.get("service") === "software" && url.hash === "#contact");
      assert.equal(await page.locator("html").getAttribute("lang"), route.lang);
      assert.equal(await page.locator("#service").inputValue(), "software");
      await page.locator("#service").selectOption("opportunity");
      assert.equal(await page.locator("#service").inputValue(), "opportunity");
      const success = await captureSuccessResponse();
      await page.route("**/_actions/contact/**", (request) => request.fulfill(success));
      await fillLead(page);
      await page.locator('#contact-form button[type="submit"]').click();
      await waitForState(page, "success");
      await context.close();
    }
  });
  test("software language switch and no-JavaScript contact alternatives remain available", async () => {
    const { page, context } = await openPage("/services/custom-software-development/");
    await page.locator("header a.lang").click();
    await page.waitForURL("**/es/servicios/software-a-medida/");
    assert.equal(await page.locator("html").getAttribute("lang"), "es");
    await context.close();
    const noJs = await openPage("/es/servicios/software-a-medida/", { javaScriptEnabled: false });
    assert.equal(await noJs.page.locator("h1").isVisible(), true);
    await noJs.page.locator(".software-hero a.btn").click();
    await noJs.page.waitForURL("**/es/?service=software#contact");
    assert.equal(await noJs.page.locator("#contact-form").isVisible(), false);
    assert.equal(await noJs.page.locator('#contact a[href^="mailto:"]').first().isVisible(), true);
    await noJs.context.close();
  });
  test("the four public routes answer 200 with one h1 and resolve every internal anchor", async () => {
    for (const route of PUBLIC_ROUTES) {
      const { page, context, response } = await openPage(route.path);
      assert.equal(response?.status(), 200, route.path);
      assert.equal(await page.locator("h1").count(), 1, route.path);
      assert.equal(await page.locator("main").count(), 1, route.path);
      const targets = await page.$$eval('a[href^="#"]', (links) =>
        links.map((link) => [link.getAttribute("href"), Boolean(document.getElementById(link.hash.slice(1)))]),
      );
      if (route.path === "/" || route.path === "/es/") {
        assert.ok(targets.length >= 3, route.path);
      }
      for (const [href, exists] of targets) assert.ok(exists, `${route.path} ${href}`);
      assert.equal(await page.locator("#main").count(), 1, route.path);
      if (route.path === "/" || route.path === "/es/") {
        for (const id of ["outcomes", "process", "faq"]) {
          assert.equal(await page.locator(`#${id}`).count(), 1, `${route.path} #${id}`);
        }
      }
      await context.close();
    }
  });

  test("home navigation reaches products, writing, biography and contact in both locales", async () => {
    for (const route of HOME_ROUTES) {
      const { page, context } = await openPage(route.path);
      for (const id of ["projects", "articles", "about", "contact"]) {
        await page.locator(`header nav a[href="#${id}"]`).click();
        assert.equal(new URL(page.url()).hash, `#${id}`, `${route.lang} ${id}`);
        assert.equal(await page.locator(`#${id}`).count(), 1, `${route.lang} ${id}`);
      }
      await context.close();
    }
  });

  test("language switches keep the current home section and the equivalent case route", async () => {
    const en = await openPage("/");
    await en.page.locator('header nav a[href="#about"]').click();
    await en.page.locator("header a[data-language-switch]").click();
    await en.page.waitForURL(/\/es\/#about$/);
    assert.equal(await en.page.locator("html").getAttribute("lang"), "es");
    await en.context.close();

    const es = await openPage("/es/");
    await es.page.locator('footer nav a[href="#articles"]').click();
    await es.page.locator("footer a[data-language-switch]").click();
    await es.page.waitForURL(/\/#articles$/);
    await es.context.close();

    const caseEn = await openPage(CASE_PATHS.en);
    await caseEn.page.locator(`header nav a[hreflang="es"]`).click();
    await caseEn.page.waitForURL(new RegExp(`${CASE_PATHS.es}$`));
    await caseEn.context.close();

    const caseEs = await openPage(CASE_PATHS.es);
    await caseEs.page.locator(`header nav a[hreflang="en"]`).click();
    await caseEs.page.waitForURL(new RegExp(`${CASE_PATHS.en}$`));
    await caseEs.context.close();
  });

  test("the Marfen selector links to the equivalent case page in each locale", async () => {
    for (const route of HOME_ROUTES) {
      const { page, context } = await openPage(route.path);
      await page.locator(`a[href="${CASE_PATHS[route.lang]}"]`).first().click();
      await page.waitForURL(new RegExp(`${CASE_PATHS[route.lang]}$`));
      assert.match(await page.locator("h1").textContent(), /^Marfen\.?$/);
      await page.locator('footer nav a[href$="#projects"]').click();
      await page.waitForURL(new RegExp(`${route.path}#projects$`));
      await context.close();
    }
  });
});

describe("contact form", () => {
  test("without JavaScript the form is hidden and the alternative channels stay visible", async () => {
    for (const route of HOME_ROUTES) {
      const { page, context } = await openPage(route.path, { javaScriptEnabled: false });
      assert.equal(await page.locator("#contact-form").isHidden(), true, `${route.lang} form`);
      const notice = page.locator("#contact noscript p");
      assert.equal(await notice.isVisible(), true, `${route.lang} notice`);
      assert.match(await notice.textContent(), /JavaScript/, route.lang);
      assert.equal(await page.locator('#contact a[href^="mailto:"]').first().isVisible(), true, route.lang);
      assert.equal(await page.locator("#contact a[href^=\"https://wa.me/\"]").first().isVisible(), true, route.lang);
      await context.close();
    }
    const { page, context } = await openPage("/");
    assert.equal(await page.locator("#contact-form").getAttribute("method"), "post");
    await context.close();
  });

  test("client validation explains each invalid field without sending", async () => {
    for (const route of HOME_ROUTES) {
      const messages = dictionaries[route.lang].contact.form;
      const { page, context, actionRequests } = await openPage(route.path);
      await page.getByRole("button", { name: messages.submitLabel }).click();
      assert.equal(await page.locator("#name-error").textContent(), messages.validation.name, route.lang);
      assert.equal(await page.locator("#name").getAttribute("aria-invalid"), "true", route.lang);
      assert.equal(await page.locator("#name").getAttribute("aria-describedby"), "name-error", route.lang);
      assert.equal(await page.evaluate(() => document.activeElement?.id), "name", route.lang);

      await fillLead(page, { message: "corto" });
      await page.getByRole("button", { name: messages.submitLabel }).click();
      assert.equal(await page.locator("#name-error").textContent(), "", route.lang);
      assert.equal(await page.locator("#message-error").textContent(), messages.validation.message, route.lang);
      assert.equal(actionRequests.length, 0, route.lang);
      await context.close();
    }
  });

  test("the form lists professional topics and accepts an explicit legacy service request", async () => {
    for (const route of HOME_ROUTES) {
      const { page, context, actionRequests } = await openPage(route.path);
      const optionValues = () => page.locator("#service option").evaluateAll((options) => options.map(({ value }) => value));
      assert.deepEqual(await optionValues(), ["", ...CONTACT_TOPIC_IDS], route.lang);
      for (const id of SERVICE_IDS) {
        await page.goto(`${server.baseUrl}${route.path}?service=${id}#contact`, { waitUntil: "networkidle" });
        assert.equal(await page.locator("#service").inputValue(), id, `${route.lang} ${id}`);
        assert.deepEqual(await optionValues(), ["", ...CONTACT_TOPIC_IDS, id]);
        await page.selectOption("#service", "collaboration");
        assert.equal(await page.locator("#service").inputValue(), "collaboration");
      }
      await page.goto(`${server.baseUrl}${route.path}?service=unknown#contact`, { waitUntil: "networkidle" });
      assert.deepEqual(await optionValues(), ["", ...CONTACT_TOPIC_IDS]);
      await page.selectOption("#service", "unsure");
      await page.selectOption("#service", "");
      assert.equal(await page.locator("#service").inputValue(), "", route.lang);
      assert.equal(actionRequests.length, 0, route.lang);
      await context.close();
    }
  });

  test("a delivery failure keeps the values, offers an alternative channel and preserves the submission id for a safe retry", async () => {
    const { page, context, actionRequests } = await openPage("/es/");
    await page.route("**/_actions/contact/**", (route) => route.abort());
    const messages = dictionaries.es.contact.form;
    await fillLead(page);
    await page.selectOption("#service", "networking");
    const submissionId = await page.locator("[data-submission-id]").inputValue();
    await page.getByRole("button", { name: messages.submitLabel }).click();
    const error = page.locator("[data-form-error]");
    await error.waitFor({ state: "visible" });

    assert.equal(actionRequests.length, 1);
    assert.match(await error.textContent(), new RegExp(messages.errorMessage.replace(".", "\\.")));
    assert.equal(await error.locator('a[href^="mailto:"]').count(), 1);
    assert.equal(await page.evaluate(() => document.activeElement?.hasAttribute("data-form-error")), true);
    assert.equal(await page.locator("#name").inputValue(), lead.name);
    assert.equal(await page.locator("#message").inputValue(), lead.message);
    assert.equal(await page.locator("[data-submission-id]").inputValue(), submissionId);
    assert.equal(await page.getByRole("button", { name: messages.submitLabel }).isEnabled(), true);
    assert.equal(await page.locator("[data-form-status]").textContent(), "");

    const events = await analyticsEvents(page);
    assert.deepEqual(events.filter(({ name }) => name.startsWith("contact_submit")), [
      { name: "contact_submit_error", data: { locale: "es" } },
    ]);
    await context.close();
  });

  test("a delivered inquiry is announced, resets the form, renews the submission id and counts once", async () => {
    const success = await captureSuccessResponse();
    const { page, context, actionRequests } = await openPage("/es/");
    await page.route("**/_actions/contact/**", (route) =>
      route.fulfill({ status: success.status, contentType: success.contentType, body: success.body }),
    );
    const messages = dictionaries.es.contact.form;
    await fillLead(page);
    await page.selectOption("#service", "collaboration");
    const submissionId = await page.locator("[data-submission-id]").inputValue();
    await page.getByRole("button", { name: messages.submitLabel }).click();
    await waitForState(page, "success");

    assert.equal(actionRequests.length, 1);
    const sent = actionRequests[0].postData() ?? "";
    assert.ok(sent.includes(submissionId) && sent.includes(lead.message));
    const status = page.locator("[data-form-status]");
    assert.equal(await status.getAttribute("role"), "status");
    assert.equal(await status.textContent(), messages.successMessage);
    assert.equal(await page.locator("[data-form-error]").isHidden(), true);
    assert.equal(await page.locator("#name").inputValue(), "");
    assert.notEqual(await page.locator("[data-submission-id]").inputValue(), submissionId);

    const events = await analyticsEvents(page);
    assert.deepEqual(events.filter(({ name }) => name.startsWith("contact_submit")), [
      { name: "contact_submit_success", data: { locale: "es", service_id: "collaboration" } },
    ]);
    await context.close();
  });

  test("a honeypot submission looks successful but is not counted as a conversion", async () => {
    const success = await captureSuccessResponse();
    const { page, context, actionRequests } = await openPage("/es/");
    await page.route("**/_actions/contact/**", (route) =>
      route.fulfill({ status: success.status, contentType: success.contentType, body: success.body }),
    );
    const messages = dictionaries.es.contact.form;
    await fillLead(page);
    await page.locator("#website").evaluate((input) => {
      input.value = "automated-check";
    });
    await page.getByRole("button", { name: messages.submitLabel }).click();
    await waitForState(page, "success");

    assert.equal(actionRequests.length, 1);
    assert.equal(await page.locator("[data-form-status]").textContent(), messages.successMessage);
    const events = await analyticsEvents(page);
    assert.deepEqual(events.filter(({ name }) => name.startsWith("contact_submit")), []);
    await context.close();
  });

  test("a server error on a field the form does not show falls back to the general error", async () => {
    const { page, context, actionRequests } = await openPage("/es/");
    const messages = dictionaries.es.contact.form;
    await fillLead(page);
    await page.locator("[data-submission-id]").evaluate((input) => {
      input.value = "not-a-uuid";
    });
    await page.getByRole("button", { name: messages.submitLabel }).click();
    await page.locator("[data-form-error]").waitFor({ state: "visible" });

    assert.equal(actionRequests.length, 1);
    for (const field of ["name", "email", "company", "service", "message"]) {
      assert.equal(await page.locator(`#${field}`).getAttribute("aria-invalid"), null, field);
    }
    assert.equal(await page.evaluate(() => document.activeElement?.hasAttribute("data-form-error")), true);
    const events = await analyticsEvents(page);
    assert.deepEqual(events.filter(({ name }) => name.startsWith("contact_submit")), [
      { name: "contact_submit_error", data: { locale: "es" } },
    ]);
    await context.close();
  });

  test("cross-origin form posts to the Action are rejected", async () => {
    const response = await fetch(`${server.baseUrl}/_actions/contact/`, {
      method: "POST",
      headers: { Origin: "https://attacker.example", "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ ...lead, locale: "es" }),
    });
    assert.equal(response.status, 403);
  });
});

describe("analytics", () => {
  test("the personal home calls to action send approved events without form content", async () => {
    const { page, context } = await openPage("/es/");
    await page.locator('header nav a[href="#contact"]').click();
    await page.locator('.hero a[href="#projects"]').click();
    await page.locator("#contact").getByRole("link", { name: dictionaries.es.contact.emailLabel }).click();
    await page.locator("#contact").getByRole("link", { name: dictionaries.es.contact.whatsappLabel }).click();
    await page.locator('footer a[href^="mailto:"]').click();

    const events = await analyticsEvents(page);
    assert.deepEqual(
      events.map(({ name, data }) => [name, data]),
      [
        ["contact_cta_click", { locale: "es", placement: "nav" }],
        ["product_click", { locale: "es", placement: "hero" }],
        ["external_contact_click", { locale: "es", placement: "contact", channel: "email" }],
        ["external_contact_click", { locale: "es", placement: "contact", channel: "whatsapp" }],
        ["external_contact_click", { locale: "es", placement: "footer", channel: "email" }],
      ],
    );
    const serialized = JSON.stringify(events);
    for (const value of Object.values(lead)) assert.ok(!serialized.includes(value), value);
    await context.close();
  });

  test("the English home reports the English locale", async () => {
    const { page, context } = await openPage("/");
    await page.locator('.hero a[href="#projects"]').click();
    assert.deepEqual(await analyticsEvents(page), [
      { name: "product_click", data: { locale: "en", placement: "hero" } },
    ]);
    await context.close();
  });
});
