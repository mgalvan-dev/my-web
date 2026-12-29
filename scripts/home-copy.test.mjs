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
const products = await read("src/data/products.ts");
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
  for (const dictionary of Object.values(dictionaries)) {
    assert.ok(dictionary.projects.labels.contexts["own-product"]);
    assert.match(dictionary.home.marfen.synthetic, /datos sintéticos|synthetic data/);
    assert.match(dictionary.home.marfen.synthetic, /no son resultados de clientes|not customer results/);
    assert.equal(dictionary.home.marfen.steps.length, 3);
  }
  assert.match(products, /id: "marfen"/);
  assert.match(products, /ownership: "own-product"/);
  assert.match(products, /status: "live"/);
  assert.match(products, /featured: true/);
  assert.match(products, /caseStudyPath:\s*\{/);
  assert.match(products, /getRoute\("marfen", "es"\)/);
  assert.match(products, /getRoute\("marfen", "en"\)/);
  assert.match(products, /screenshots:\s*\[/);
  assert.match(products, /ogImageAlt:/);
  assert.match(products, /Retail management/);
  assert.match(products, /Gestión para comercios/);
  assert.match(studio, /id="products"/);
  assert.match(studio, /getProduct\("marfen"\)/);
  assert.match(studio, /href=\{marfenProduct\.website\}/);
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

test("the biography separates current employment from Marfen and the editorial section reads the published collection", () => {
  for (const { about, home } of Object.values(dictionaries)) {
    assert.match(about.paragraphs[0], /Full Stack Software Engineer en Dam Squad desde noviembre de 2025|Full Stack Software Engineer at Dam Squad since November 2025/);
    assert.match(about.experience[0].organization, /Dam Squad/);
    assert.match(about.experience[0].role, /Full Stack Software Engineer/);
    assert.match(about.experience[0].period, /noviembre de 2025|November 2025/);
    assert.equal(about.experience[0].type, "employment");
    assert.equal(about.experience[1].organization, "Marfen");
    assert.equal(about.experience[1].type, "own-product");
    assert.match(about.paragraphs[1], /Marfen/);
    assert.match(about.primaryCta, /Contact me|Hablemos/);
    assert.deepEqual(Object.keys(about.socialLabels), ["github", "linkedin", "x"]);
    assert.match(home.articles.emptyTitle, /en preparación|in progress/i);
    assert.ok(home.articles.emptyText);
    assert.ok(home.articles.readMore);
  }
  assert.match(studio, /getPublishedArticles\(lang\)/);
  assert.match(studio, /recentArticles.length === 0/);
  assert.match(studio, /blogPath\(article\.data\.locale, article\.data\.slug\)/);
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
  assert.match(marfenCase, /My own product · Live/);
  assert.match(marfenCase, /comercio de mi familia/);
  assert.match(marfenCase, /family-run shop/);
  assert.match(marfenCase, /tenant and access boundary/);
  assert.match(marfenCase, /tenant|límite de acceso/);
  assert.match(marfenCase, /datos sintéticos|synthetic/i);
  assert.match(marfenCase, /without presenting future functionality as available/);
  assert.match(marfenCase, /sin presentar funcionalidades futuras como disponibles/);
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
