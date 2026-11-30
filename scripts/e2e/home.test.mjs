import assert from "node:assert/strict";
import { after, before, describe, test } from "node:test";
import { chromium } from "playwright";

import { startDevServer } from "./server.mjs";

const es = {
  name: "Ingresá tu nombre (entre 2 y 100 caracteres).",
  message: "Contame un poco más (entre 10 y 2000 caracteres).",
  success: "Recibí tu consulta. Gracias por contarme sobre tu proyecto.",
  error: "No se pudo enviar tu consulta. Intentá nuevamente.",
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

const openPage = async (path, { width = 1280, height = 900 } = {}) => {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  await context.addInitScript(() => {
    window.__analytics = [];
    window.va = (...call) => window.__analytics.push(call);
    window.addEventListener("click", (event) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link && (link.protocol === "mailto:" || link.target === "_blank")) event.preventDefault();
    });
  });
  const page = await context.newPage();
  const actionRequests = [];
  page.on("request", (request) => {
    if (request.url().includes("/_actions/contact")) actionRequests.push(request);
  });
  await page.goto(server.baseUrl + path, { waitUntil: "networkidle" });
  return { page, context, actionRequests };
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
  test("sections follow the specification and every navigation link resolves", async () => {
    const { page, context } = await openPage("/es/");
    const sections = await page.$$eval("main section[id]", (elements) => elements.map(({ id }) => id));
    assert.deepEqual(sections, ["outcomes", "services", "projects", "products", "process", "about", "faq", "contact"]);
    const targets = await page.$$eval('header a[href^="#"], footer a[href^="#"]', (links) =>
      links.map((link) => [link.getAttribute("href"), Boolean(document.getElementById(link.hash.slice(1)))]),
    );
    assert.ok(targets.length >= 10);
    for (const [href, exists] of targets) assert.ok(exists, href);
    assert.equal(await page.locator("h1").count(), 1);
    await context.close();
  });

  test("hero calls to action lead to contact and services", async () => {
    const { page, context } = await openPage("/");
    await page.locator("#main section").first().getByRole("link", { name: "Let's talk about your project" }).click();
    assert.equal(new URL(page.url()).hash, "#contact");
    await page.getByRole("link", { name: "Explore services" }).click();
    assert.equal(new URL(page.url()).hash, "#services");
    await context.close();
  });

  test("switching language keeps the current section", async () => {
    const { page, context } = await openPage("/");
    await page.locator('header a[href="#about"]').click();
    await page.locator("header a[data-language-switch]").click();
    await page.waitForURL(/\/es\/#about$/);
    assert.equal(await page.locator("html").getAttribute("lang"), "es");

    await page.goto(`${server.baseUrl}/es/`);
    await page.locator("footer a[data-language-switch]").click();
    await page.waitForURL(`${server.baseUrl}/`);
    await context.close();
  });

  test("the mobile menu opens and closes after choosing a section", async () => {
    const { page, context } = await openPage("/es/", { width: 375, height: 800 });
    const menu = page.locator("[data-navigation-menu]");
    assert.equal(await menu.evaluate((element) => element.open), false);
    await page.locator("[data-navigation-menu] summary").click();
    assert.equal(await menu.evaluate((element) => element.open), true);
    await page.locator('[data-navigation-links] a[href="#services"]').click();
    assert.equal(await menu.evaluate((element) => element.open), false);
    assert.equal(new URL(page.url()).hash, "#services");
    await context.close();
  });
});

describe("contact form", () => {
  test("client validation explains each invalid field without sending", async () => {
    const { page, context, actionRequests } = await openPage("/es/");
    await page.getByRole("button", { name: "Enviar consulta" }).click();
    assert.equal(await page.locator("#name-error").textContent(), es.name);
    assert.equal(await page.locator("#name").getAttribute("aria-invalid"), "true");
    assert.equal(await page.locator("#name").getAttribute("aria-describedby"), "name-error");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "name");

    await fillLead(page, { message: "corto" });
    await page.getByRole("button", { name: "Enviar consulta" }).click();
    assert.equal(await page.locator("#name-error").textContent(), "");
    assert.equal(await page.locator("#message-error").textContent(), es.message);
    assert.equal(actionRequests.length, 0);
    await context.close();
  });

  test("a service call to action preselects the service", async () => {
    const { page, context } = await openPage("/es/");
    await page.getByRole("link", { name: "Consultar por este servicio: Automatización e integraciones" }).click();
    assert.equal(new URL(page.url()).hash, "#contact");
    assert.equal(await page.locator("#service").inputValue(), "automation");
    await context.close();
  });

  test("a delivery failure keeps the values, offers an alternative channel and renews the submission id", async () => {
    const { page, context, actionRequests } = await openPage("/es/");
    await fillLead(page);
    await page.selectOption("#service", "web");
    const submissionId = await page.locator("[data-submission-id]").inputValue();
    await page.getByRole("button", { name: "Enviar consulta" }).dblclick();
    const error = page.locator("[data-form-error]");
    await error.waitFor({ state: "visible" });

    assert.equal(actionRequests.length, 1);
    assert.match(await error.textContent(), new RegExp(es.error.replace(".", "\\.")));
    assert.equal(await error.locator('a[href^="mailto:"]').count(), 1);
    assert.equal(await page.evaluate(() => document.activeElement?.hasAttribute("data-form-error")), true);
    assert.equal(await page.locator("#name").inputValue(), lead.name);
    assert.equal(await page.locator("#message").inputValue(), lead.message);
    assert.notEqual(await page.locator("[data-submission-id]").inputValue(), submissionId);
    assert.equal(await page.getByRole("button", { name: "Enviar consulta" }).isEnabled(), true);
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
    await fillLead(page);
    await page.selectOption("#service", "ai");
    const submissionId = await page.locator("[data-submission-id]").inputValue();
    await page.getByRole("button", { name: "Enviar consulta" }).click();
    await waitForState(page, "success");

    assert.equal(actionRequests.length, 1);
    const sent = actionRequests[0].postData() ?? "";
    assert.ok(sent.includes(submissionId) && sent.includes(lead.message));
    const status = page.locator("[data-form-status]");
    assert.equal(await status.getAttribute("role"), "status");
    assert.equal(await status.textContent(), es.success);
    assert.equal(await page.locator("[data-form-error]").isHidden(), true);
    assert.equal(await page.locator("#name").inputValue(), "");
    assert.notEqual(await page.locator("[data-submission-id]").inputValue(), submissionId);

    const events = await analyticsEvents(page);
    assert.deepEqual(events.filter(({ name }) => name.startsWith("contact_submit")), [
      { name: "contact_submit_success", data: { locale: "es", service_id: "ai" } },
    ]);
    await context.close();
  });

  test("a honeypot submission looks successful but is not counted as a conversion", async () => {
    const { page, context, actionRequests } = await openPage("/es/");
    await fillLead(page);
    await page.locator("#website").evaluate((input) => {
      input.value = "automated-check";
    });
    await page.getByRole("button", { name: "Enviar consulta" }).click();
    await waitForState(page, "success");

    assert.equal(actionRequests.length, 1);
    assert.equal(await page.locator("[data-form-status]").textContent(), es.success);
    const events = await analyticsEvents(page);
    assert.deepEqual(events.filter(({ name }) => name.startsWith("contact_submit")), []);
    await context.close();
  });

  test("a server error on a field the form does not show falls back to the general error", async () => {
    const { page, context, actionRequests } = await openPage("/es/");
    await fillLead(page);
    await page.locator("[data-submission-id]").evaluate((input) => {
      input.value = "not-a-uuid";
    });
    await page.getByRole("button", { name: "Enviar consulta" }).click();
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
  test("every call to action sends its approved event, placement and parameters", async () => {
    const { page, context } = await openPage("/es/");
    const hero = page.locator("#main section").first();
    await hero.getByRole("link", { name: "Hablemos de tu proyecto" }).click();
    await hero.getByRole("link", { name: "Explorar servicios" }).click();
    await page.locator('header a[href="#contact"]').click();
    await page.getByRole("link", { name: "Consultar por este servicio: Sitios web y landing pages" }).click();
    await page.locator("#services").getByRole("link", { name: "Consultar por un proyecto" }).click();
    await page.getByRole("link", { name: "Conocer Marfen" }).click();
    await page.locator("#about").getByRole("link", { name: "Hablemos de tu proyecto" }).click();
    await page.locator("#about").getByRole("link", { name: "Ver LinkedIn" }).click();
    await page.getByRole("link", { name: "Enviar un email" }).click();
    await page.getByRole("link", { name: "Escribirme por WhatsApp" }).click();
    await page.locator('footer a[href^="mailto:"]').click();
    await page.locator("footer").getByRole("link", { name: "LinkedIn" }).click();
    await fillLead(page);
    await page.locator('header a[href="#projects"]').click();
    await page.locator("footer").getByRole("link", { name: "GitHub" }).click();

    const events = await analyticsEvents(page);
    assert.deepEqual(
      events.map(({ name, data }) => [name, data]),
      [
        ["contact_cta_click", { locale: "es", placement: "hero" }],
        ["service_cta_click", { locale: "es", placement: "hero" }],
        ["contact_cta_click", { locale: "es", placement: "nav" }],
        ["service_cta_click", { locale: "es", placement: "service_card", service_id: "web" }],
        ["contact_cta_click", { locale: "es", placement: "services" }],
        ["product_click", { locale: "es", placement: "products" }],
        ["contact_cta_click", { locale: "es", placement: "about" }],
        ["external_contact_click", { locale: "es", placement: "about", channel: "linkedin" }],
        ["external_contact_click", { locale: "es", placement: "contact", channel: "email" }],
        ["external_contact_click", { locale: "es", placement: "contact", channel: "whatsapp" }],
        ["external_contact_click", { locale: "es", placement: "footer", channel: "email" }],
        ["external_contact_click", { locale: "es", placement: "footer", channel: "linkedin" }],
      ],
    );
    const serialized = JSON.stringify(events);
    for (const value of Object.values(lead)) assert.ok(!serialized.includes(value), value);
    await context.close();
  });

  test("the English page reports the English locale", async () => {
    const { page, context } = await openPage("/");
    await page.locator("#main section").first().getByRole("link", { name: "Let's talk about your project" }).click();
    assert.deepEqual(await analyticsEvents(page), [
      { name: "contact_cta_click", data: { locale: "en", placement: "hero" } },
    ]);
    await context.close();
  });
});
