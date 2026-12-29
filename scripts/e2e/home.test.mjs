import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, describe, test } from "node:test";
import { chromium } from "playwright";

import { CASE_PATHS, HOME_ROUTES, PUBLIC_ROUTES } from "../fixtures/studio-contract.mjs";
import { CONTACT_TOPIC_IDS } from "../../src/data/contact-topics.mjs";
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
  test("both homes link the editorial section to the localized blog", async () => {
    for (const [home, blog] of [["/", "/blog/"], ["/es/", "/es/blog/"]]) {
      const { page, context } = await openPage(home);
      await page.locator('header a[href="#articles"]').click();
      assert.equal(await page.locator("#articles .editorial__empty").isVisible(), true);
      assert.equal(await page.locator(`#articles a[href="${blog}"]`).count(), 1);
      assert.equal(await page.locator("#articles .editorial__list").count(), 0);
      await context.close();
    }
  });

  test("retained public routes answer 200 with one h1 and resolve every internal anchor", async () => {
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

  test("the form accepts professional topics and ignores retired service requests", async () => {
    for (const route of HOME_ROUTES) {
      const { page, context, actionRequests } = await openPage(route.path);
      const optionValues = () => page.locator("#service option").evaluateAll((options) => options.map(({ value }) => value));
      assert.deepEqual(await optionValues(), ["", ...CONTACT_TOPIC_IDS], route.lang);
      await page.goto(`${server.baseUrl}${route.path}?service=software#contact`, { waitUntil: "networkidle" });
      assert.equal(await page.locator("#service").inputValue(), "");
      assert.deepEqual(await optionValues(), ["", ...CONTACT_TOPIC_IDS]);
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
