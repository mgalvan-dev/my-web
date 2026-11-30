import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { FORBIDDEN_CLAIMS, MARFEN_URL, spec } from "./fixtures/website-spec.mjs";

const readJson = async (path) => JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), "utf8"));
const dictionaries = {
  en: await readJson("src/dictionaries/en.json"),
  es: await readJson("src/dictionaries/es.json"),
};
const locales = Object.keys(dictionaries);

test("metadata uses the approved localized title and description", () => {
  for (const locale of locales) {
    const { metadata } = dictionaries[locale];
    assert.equal(metadata.title, spec[locale].metadata.title, locale);
    assert.equal(metadata.description, spec[locale].metadata.description, locale);
  }
});

test("navigation lists services, projects, products, about and contact", () => {
  for (const locale of locales) {
    const { navigation } = dictionaries[locale];
    assert.deepEqual(
      [navigation.services, navigation.projects, navigation.products, navigation.about, navigation.contact],
      spec[locale].navigation,
      locale,
    );
  }
});

test("hero communicates the approved positioning and calls to action", () => {
  for (const locale of locales) {
    assert.deepEqual(dictionaries[locale].hero, spec[locale].hero, locale);
  }
});

test("outcomes present the three approved business results", () => {
  for (const locale of locales) {
    const { outcomes } = dictionaries[locale];
    assert.equal(outcomes.title, spec[locale].outcomes.title, locale);
    assert.deepEqual(
      outcomes.items.map(({ title, description }) => [title, description]),
      spec[locale].outcomes.items,
      locale,
    );
  }
});

test("services present the five offers with signals, examples and calls to action", () => {
  for (const locale of locales) {
    const { services } = dictionaries[locale];
    const expected = spec[locale].services;
    assert.equal(services.title, expected.title, locale);
    assert.equal(services.cta, expected.cta, locale);
    assert.deepEqual(
      services.items.map(({ id, title, description, signal, example }) => ({ id, title, description, signal, example })),
      expected.items,
      locale,
    );
    for (const item of services.items) assert.equal(item.cta, expected.itemCta, `${locale}.${item.id}`);
  }
});

test("projects and products use the approved headings and Marfen copy", () => {
  for (const locale of locales) {
    const { projects, products } = dictionaries[locale];
    assert.equal(projects.title, spec[locale].projects.title, locale);
    assert.equal(projects.intro, spec[locale].projects.intro, locale);
    assert.equal(products.title, spec[locale].products.title, locale);
    assert.equal(products.marfen.title, "Marfen");
    assert.equal(products.marfen.body[0], spec[locale].products.description, locale);
    assert.equal(products.marfen.cta, spec[locale].products.cta, locale);
    assert.equal(products.marfen.url, MARFEN_URL);
  }
});

test("process explains the four steps including alternatives to building from scratch", () => {
  for (const locale of locales) {
    const { process } = dictionaries[locale];
    assert.equal(process.title, spec[locale].process.title, locale);
    assert.deepEqual(process.steps.map(({ number }) => number), ["01", "02", "03", "04"]);
    assert.deepEqual(
      process.steps.map(({ title, description }) => [title, description]),
      spec[locale].process.steps,
      locale,
    );
  }
});

test("about keeps the approved first-person introduction", () => {
  for (const locale of locales) {
    assert.equal(dictionaries[locale].about.paragraphs.join(" "), spec[locale].about.text, locale);
  }
});

test("FAQ answers the five approved questions", () => {
  for (const locale of locales) {
    const { faq } = dictionaries[locale];
    assert.equal(faq.title, spec[locale].faq.title, locale);
    assert.deepEqual(faq.items.map(({ question, answer }) => [question, answer]), spec[locale].faq.items, locale);
  }
});

test("contact uses the approved invitation, labels and submission feedback", () => {
  for (const locale of locales) {
    const { contact } = dictionaries[locale];
    const expected = spec[locale].contact;
    assert.equal(contact.title, expected.title, locale);
    assert.equal(contact.text, expected.text, locale);
    assert.equal(contact.form.submitLabel, expected.submit, locale);
    assert.equal(contact.form.successMessage, expected.success, locale);
    assert.equal(contact.form.errorMessage, expected.error, locale);
    assert.deepEqual(
      {
        name: contact.form.nameLabel,
        email: contact.form.emailLabel,
        company: contact.form.companyLabel,
        service: contact.form.serviceLabel,
        message: contact.form.messageLabel,
      },
      expected.labels,
      locale,
    );
    assert.match(contact.form.errorAlternative, /\{email\}/);
    assert.ok(contact.form.privacyNotice.includes("Resend"), locale);
  }
});

test("published copy avoids prices, guarantees, invented proof and confidential names", () => {
  for (const locale of locales) {
    const serialized = JSON.stringify(dictionaries[locale]);
    for (const pattern of FORBIDDEN_CLAIMS) assert.doesNotMatch(serialized, pattern, `${locale}: ${pattern}`);
    assert.doesNotMatch(serialized, /Open to remote opportunities|Abierto a oportunidades remotas/);
    assert.doesNotMatch(JSON.stringify(dictionaries[locale].hero), /React|Next\.js|TypeScript|n8n/);
  }
});

test("Marfen keeps the approved claims about iteration with users and everyday use", () => {
  assert.deepEqual(dictionaries.es.products.marfen.proof, [
    "Diseño de producto",
    "Arquitectura y desarrollo",
    "Mantenimiento",
    "Iteración con usuarios",
  ]);
  assert.deepEqual(dictionaries.en.products.marfen.proof, [
    "Product design",
    "Architecture and development",
    "Maintenance",
    "Iteration with users",
  ]);
  assert.match(dictionaries.es.products.marfen.body[1], /a partir del uso cotidiano\.$/);
  assert.match(dictionaries.en.products.marfen.body[1], /informed by everyday use\.$/);
});

test("Marfen is presented as a live own product without unsupported claims", () => {
  for (const locale of locales) {
    const { marfen } = dictionaries[locale].products;
    const serialized = JSON.stringify(marfen).toLocaleLowerCase();
    assert.match(marfen.eyebrow, /own product · live|producto propio · en producción/i);
    assert.doesNotMatch(serialized, /arca|e.invoicing|facturaci[oó]n electr[oó]nica|kioscos?|despensas?/);
    assert.doesNotMatch(serialized, /in validation|en validación|marfen\.mgalvan\.dev|pos\.mgalvan\.dev/);
  }
});

test("projects distinguish own products from team work without exposing client industries", () => {
  for (const locale of locales) {
    const { projects } = dictionaries[locale];
    assert.equal(projects.featuredProduct.name, "Marfen");
    assert.equal(projects.featuredProduct.context, "own-product");
    assert.equal(projects.featuredProduct.status, "live");
    const contexts = projects.items.map(({ context }) => context);
    assert.deepEqual(contexts, ["dam-squad", "professional-experience", "own-product"]);
    const practice = projects.items.at(-1);
    assert.equal(practice.status, "in-development");
    assert.equal(practice.url, undefined);
    const teamWork = projects.items[0];
    assert.match(teamWork.description, /Dam Squad/);
    assert.doesNotMatch(JSON.stringify(projects), /seguros|insurance/i);
  }
});
