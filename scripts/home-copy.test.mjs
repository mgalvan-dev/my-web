import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

import {
  FORBIDDEN_CLAIMS,
  SERVICE_IDS,
  studioCopy,
  contactCopy,
} from "./fixtures/studio-contract.mjs";

const root = new URL("..", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const readJson = async (path) => JSON.parse(await read(path));
const exists = async (path) => stat(new URL(path, root)).then(() => true, () => false);

const dictionaries = {
  en: await readJson("src/dictionaries/en.json"),
  es: await readJson("src/dictionaries/es.json"),
};
const studio = await read("src/components/studio/studio.astro");
const marfenCase = await read("src/data/marfen-case.ts");
const locales = Object.keys(dictionaries);

const assertIncludes = (source, value, label) => {
  assert.ok(source.includes(value), `${label}: missing "${value}"`);
};

test("metadata presents mgalvan.dev as a software studio in both locales", () => {
  const expected = {
    en: /software studio/i,
    es: /estudio de software/i,
  };
  for (const locale of locales) {
    const { metadata } = dictionaries[locale];
    assert.match(metadata.title, /\| mgalvan\.dev$/, `${locale} title`);
    assert.match(metadata.title, expected[locale], `${locale} title descriptor`);
    assert.ok(metadata.description.length >= 60, `${locale} description is too short`);
    assert.ok(metadata.description.length <= 200, `${locale} description is too long`);
    assert.doesNotMatch(metadata.title, /Marco Galván \|/i, locale);
    assert.doesNotMatch(metadata.description, /independent software consulting|consultoría tecnológica/i, locale);
  }
});

test("home hero states the approved studio positioning and calls to action", () => {
  for (const [locale, copy] of Object.entries(studioCopy)) {
    for (const value of [
      copy.eyebrow,
      copy.title,
      copy.description,
      copy.primary,
      copy.secondary,
    ]) {
      assertIncludes(studio, value, `${locale} hero`);
    }
  }
  assert.match(studio, /href="#contact"[^>]*data-analytics-placement="hero"/);
  assert.match(studio, /href="#projects"[^>]*>\{t\.secondary\}/);
});

test("work section keeps Marfen as the only own product in production", () => {
  for (const [locale, copy] of Object.entries(studioCopy)) {
    for (const value of [
      copy.workTitle,
      copy.workIntro,
      copy.product,
      copy.productDescription,
      copy.case,
      copy.visit,
      copy.synthetic,
    ]) {
      assertIncludes(studio, value, `${locale} work`);
    }
  }
  assert.match(studio, /id="products"/);
  assert.match(studio, /getRoute\("marfen", lang\)/);
  assert.match(studio, /href="https:\/\/marfen\.com\.ar\/"/);
  assert.doesNotMatch(studio, /Dam Squad|Helmcode|selectedWork/i);
});

test("the four service cards keep the approved order, copy and preselection hooks", () => {
  assert.deepEqual(SERVICE_IDS, ["web", "software", "automation", "ai"]);
  assert.match(studio, /const ids = \["web", "software", "automation", "ai"\]/);
  for (const [locale, copy] of Object.entries(studioCopy)) {
    for (const value of [
      copy.serviceTitle,
      copy.serviceIntro,
      copy.consult,
      copy.continuity,
      copy.maintenance,
      copy.aiPrinciple,
      ...copy.serviceNames,
      ...copy.serviceDescriptions,
    ]) {
      assertIncludes(studio, value, `${locale} services`);
    }
  }
  for (const id of SERVICE_IDS) {
    assert.match(
      studio,
      new RegExp(`data-service=\\{id\\}[\\s\\S]*?data-analytics-service-id=\\{id\\}`),
      `service card ${id} must expose its preselection id`,
    );
  }
  assert.match(studio, /href="#contact" data-service=\{id\}/);
  for (const locale of locales) {
    const { services } = dictionaries[locale];
    assert.deepEqual(
      services.items.map(({ id }) => id),
      ["web", "automation", "software", "ai", "maintenance", "partnership"],
      `${locale} contact catalog`,
    );
    assert.ok(services.items.every(({ cta }) => cta.trim().length > 0), `${locale} service CTA`);
  }
});

test("the custom software card names mobile applications without adding a fifth service", () => {
  const mobile = { es: /aplicaciones web y móviles/, en: /web and mobile applications/ };
  for (const [locale, copy] of Object.entries(studioCopy)) {
    assert.equal(copy.serviceNames.length, 4, `${locale} service names`);
    assert.match(copy.serviceDescriptions[1], mobile[locale], `${locale} software description`);
    const software = dictionaries[locale].services.items.find(({ id }) => id === "software");
    assert.equal(software.description, copy.serviceDescriptions[1], `${locale} catalog description`);
  }
});

test("approach, founder and FAQ keep the approved content and four useful objections", () => {
  for (const [locale, copy] of Object.entries(studioCopy)) {
    for (const value of [
      copy.approachTitle,
      copy.approachIntro,
      copy.founderTitle,
      ...copy.founderBody,
      copy.faqTitle,
      ...copy.steps.flat(),
      ...copy.questions.flat(),
      copy.rights,
    ]) {
      assertIncludes(studio, value, `${locale} studio content`);
    }
  }
  assert.match(studio, /\{t\.questions\.map\(\(\[question, answer\]\)/);
  assert.doesNotMatch(studio, /How much does a project cost|Cuánto cuesta un proyecto/i);
});

test("contact keeps the approved invitation, accessible labels and localized feedback", () => {
  for (const [locale, expected] of Object.entries(contactCopy)) {
    const { contact } = dictionaries[locale];
    assert.equal(contact.title, expected.title, `${locale} title`);
    assert.equal(contact.text, expected.text, `${locale} text`);
    assert.equal(contact.emailLabel, expected.emailLabel, `${locale} email channel`);
    assert.equal(contact.whatsappLabel, expected.whatsappLabel, `${locale} WhatsApp channel`);
    assert.deepEqual(
      {
        name: contact.form.nameLabel,
        email: contact.form.emailLabel,
        company: contact.form.companyLabel,
        service: contact.form.serviceLabel,
        message: contact.form.messageLabel,
      },
      expected.labels,
      `${locale} form labels`,
    );
    assert.equal(contact.form.submitLabel, expected.submit, `${locale} submit`);
    assert.equal(contact.form.successMessage, expected.success, `${locale} success`);
    assert.ok(contact.form.errorMessage.trim().length > 0, `${locale} error`);
    assert.match(contact.form.errorAlternative, /\{email\}/, `${locale} error alternative`);
    assert.ok(contact.form.privacyNotice.includes("Resend"), `${locale} privacy notice`);
    for (const [field, message] of Object.entries(contact.form.validation)) {
      assert.ok(message.trim().length > 0, `${locale} validation.${field}`);
    }
  }
});

test("published copy avoids prices, guarantees, invented proof and former employers", () => {
  for (const source of [studio, marfenCase]) {
    for (const pattern of FORBIDDEN_CLAIMS) {
      assert.doesNotMatch(source, pattern, String(pattern));
    }
  }
  assert.doesNotMatch(studio, /React|Next\.js|TypeScript|n8n/);
  assert.doesNotMatch(studio, /Open to remote opportunities|Abierto a oportunidades remotas/);
});

test("the Marfen case describes a live own product with synthetic demonstration data", () => {
  assert.match(marfenCase, /Producto propio · En producción/);
  assert.match(marfenCase, /Our product · Live/);
  assert.match(marfenCase, /datos sintéticos|synthetic/i);
  assert.doesNotMatch(marfenCase, /clientes reales|real customer|revenue growth|crecimiento de ingresos/i);
  assert.doesNotMatch(marfenCase, /ARCA|facturaci[oó]n electr[oó]nica|kioscos?|despensas?/i);
  assert.match(marfenCase, /Visitar marfen\.com\.ar/);
  assert.match(marfenCase, /Visit marfen\.com\.ar/);
});

test("the approved studio assets exist and are non-empty", async () => {
  for (const path of [
    "public/studio/bridge.svg",
    "public/studio/founder-400.webp",
    "public/studio/founder-800.webp",
    "public/studio/marfen-report.webp",
    "public/studio/marfen-pos.webp",
    "public/studio/marfen-inventory.webp",
    "public/studio/marfen-mobile.webp",
    ...["pos", "inventory", "report"].flatMap((name) => [720, 1440].map((width) => `public/studio/marfen-${name}-${width}.webp`)),
    "public/studio/marfen-mobile-390.webp",
  ]) {
    assert.equal(await exists(path), true, path);
    const minimum = path.endsWith(".svg") ? 200 : 1024;
    assert.ok((await stat(new URL(path, root))).size > minimum, `${path} is too small`);
  }
});
