import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

import { FORBIDDEN_CLAIMS } from "./fixtures/studio-contract.mjs";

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

test("metadata identifies Marco and his work in both locales", () => {
  for (const locale of locales) {
    const { metadata } = dictionaries[locale];
    assert.match(metadata.title, /^Marco Galván .*\| mgalvan\.dev$/);
    assert.match(metadata.description, /ingeniería|engineering/i);
    assert.match(metadata.description, /Marfen/);
    assert.doesNotMatch(metadata.title + metadata.description, /Software Studio|Estudio de software/i);
  }
});

test("the hero uses the approved first-person message and points to products and writing", () => {
  const expectedTitles = { es: "Construyo software y productos digitales.", en: "I build software and digital products." };
  for (const locale of locales) {
    const { hero } = dictionaries[locale];
    assert.equal(hero.eyebrow, "Marco Galván");
    assert.equal(hero.title, expectedTitles[locale]);
    assert.match(hero.description, /arquitectura|architecture/);
    assert.match(hero.description, /productos propios|my own products/);
  }
  assert.match(studio, /href="#projects"[^>]*>\{hero\.primaryCta\}/);
  assert.match(studio, /href="#articles"[^>]*>\{hero\.secondaryCta\}/);
});

test("Marfen is presented as Marco's own product with the original demo caveat", () => {
  for (const [locale, dictionary] of Object.entries(dictionaries)) {
    const { featuredProduct, items } = dictionary.projects;
    assert.equal(featuredProduct.name, "Marfen");
    assert.equal(featuredProduct.context, "own-product");
    assert.equal(featuredProduct.status, "live");
    assert.equal(items.length, 0, locale);
    assert.match(dictionary.home.marfen.description, /own product|producto propio/i);
    assert.match(dictionary.home.marfen.synthetic, /datos sintéticos|synthetic data/);
    assert.match(dictionary.home.marfen.synthetic, /no son resultados de clientes|not customer results/);
    assert.equal(dictionary.home.marfen.steps.length, 3);
  }
  assert.match(studio, /id="products"/);
  assert.match(studio, /getRoute\("marfen", lang\)/);
  assert.match(studio, /href="https:\/\/marfen\.com\.ar\/"/);
});

test("the engineering chapter covers four specialties without pitching services", () => {
  for (const { home, process } of Object.values(dictionaries)) {
    assert.deepEqual(Object.keys(home.engineering.items), ["web", "software", "automation", "ai"]);
    assert.match(home.engineering.items.web.title, /mobile|móvil/i);
    assert.equal(process.steps.length, 4);
    assert.ok(Object.values(home.engineering.items).every(({ title, text }) => title && text));
  }
  assert.doesNotMatch(studio, /service_cta_click|Explore the service|Conocer el servicio/);
});

test("the biography separates current employment from Marfen and labels notes as in progress", () => {
  for (const { about, home } of Object.values(dictionaries)) {
    assert.match(about.paragraphs[0], /desarrollador de software en Dam Squad|software developer at Dam Squad/);
    assert.match(about.paragraphs[1], /Marfen, (un producto propio|a product of my own)/);
    assert.match(about.primaryCta, /CV/);
    assert.match(home.articles.title, /en preparación|in progress/i);
    assert.equal(home.articles.items.length, 3);
    assert.ok(home.articles.items.every(({ title, text }) => title && text.includes("Marfen")));
  }
});

test("contact copy supports professional conversations, accessible labels, and localized feedback", () => {
  const topics = { es: "Motivo de contacto", en: "Reason for reaching out" };
  for (const [locale, { contact }] of Object.entries(dictionaries)) {
    assert.match(contact.text, /oportunidad profesional|professional opportunity/);
    assert.match(contact.whatsappLabel, /WhatsApp/);
    assert.match(contact.whatsappMessage, /Marco/);
    assert.equal(contact.form.serviceLabel, topics[locale]);
    for (const field of ["nameLabel", "emailLabel", "companyLabel", "messageLabel", "submitLabel", "successMessage", "errorMessage"]) {
      assert.ok(contact.form[field].trim(), `${locale} ${field}`);
    }
    assert.match(contact.form.errorAlternative, /\{email\}/);
    assert.match(contact.form.privacyNotice, /Resend/);
    assert.ok(Object.values(contact.form.validation).every((message) => message.trim()));
  }
});

test("public personal copy avoids client names, confidential details, and invented claims", () => {
  for (const { metadata, hero, about, home, contact } of Object.values(dictionaries)) {
    const visible = JSON.stringify({ metadata, hero, about, home, contact });
    for (const pattern of FORBIDDEN_CLAIMS) {
      assert.doesNotMatch(visible, pattern, String(pattern));
      assert.doesNotMatch(marfenCase, pattern, String(pattern));
    }
    assert.doesNotMatch(visible, /Open to remote opportunities|Abierto a oportunidades remotas/);
  }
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
