import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { SERVICE_LABELS, VALIDATION_MESSAGES } from "../src/actions/contact-input.mjs";
import { CONTACT_SERVICE_IDS, CONTACT_TOPIC_IDS, SERVICE_IDS } from "../src/data/service-ids.mjs";

const readJson = async (path) => JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), "utf8"));
const [english, spanish] = await Promise.all([
  readJson("src/dictionaries/en.json"),
  readJson("src/dictionaries/es.json"),
]);

const LANGUAGE_NEUTRAL_KEYS = new Set(["id", "context", "status", "number", "url"]);

const describeShape = (value, path = "$") => {
  if (Array.isArray(value)) {
    return [`${path}[${value.length}]`, ...value.flatMap((item, index) => describeShape(item, `${path}[${index}]`))];
  }
  if (value && typeof value === "object") {
    return Object.keys(value)
      .sort()
      .flatMap((key) => [`${path}.${key}`, ...describeShape(value[key], `${path}.${key}`)]);
  }
  return [`${path}:${typeof value}`];
};

const collectEntries = (value, path = "$") => {
  if (Array.isArray(value)) return value.flatMap((item, index) => collectEntries(item, `${path}[${index}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) => collectEntries(child, `${path}.${key}`));
  }
  return [[path, value]];
};

test("Spanish and English dictionaries share the same shape", () => {
  assert.deepEqual(describeShape(spanish), describeShape(english));
});

test("language-neutral identifiers are identical in both locales", () => {
  const neutral = (dictionary) =>
    collectEntries(dictionary).filter(([path]) => LANGUAGE_NEUTRAL_KEYS.has(path.split(".").at(-1)));
  assert.deepEqual(neutral(spanish), neutral(english));
});

test("every visible dictionary string has content", () => {
  for (const dictionary of [english, spanish]) {
    for (const [path, value] of collectEntries(dictionary)) {
      if (typeof value === "string") assert.ok(value.trim().length > 0, `${path} is empty`);
    }
  }
});

test("the services catalog follows the shared service ids in the approved order", () => {
  assert.deepEqual(SERVICE_IDS, ["web", "automation", "software", "ai", "maintenance", "partnership"]);
  for (const dictionary of [english, spanish]) {
    assert.deepEqual(dictionary.services.items.map(({ id }) => id), SERVICE_IDS);
  }
});

test("server validation messages and email labels match the localized dictionaries", () => {
  for (const [locale, dictionary] of [["en", english], ["es", spanish]]) {
    for (const [field, message] of Object.entries(dictionary.contact.form.validation)) {
      assert.equal(VALIDATION_MESSAGES[locale][field], message, `${locale}.${field}`);
    }
    for (const service of dictionary.services.items) {
      assert.equal(SERVICE_LABELS[service.id][locale], service.title, `${locale}.${service.id}`);
    }
    assert.equal(SERVICE_LABELS.unsure[locale], dictionary.contact.form.unsureOption);
  }
});

test("language switch labels start with the visible language code", () => {
  assert.match(english.navigation.languageLabel, /^ES\b/);
  assert.match(spanish.navigation.languageLabel, /^EN\b/);
});

test("the service id type declarations match the runtime lists", async () => {
  const declarations = await readFile(new URL("../src/data/service-ids.d.mts", import.meta.url), "utf8");
  const declared = (name) => {
    const tuple = new RegExp(`${name}: readonly \\[([^\\]]+)\\]`).exec(declarations)?.[1] ?? "";
    return [...tuple.matchAll(/"([^"]+)"/g)].map(([, id]) => id);
  };
  assert.deepEqual(declared("SERVICE_IDS"), [...SERVICE_IDS]);
  assert.deepEqual(declared("CONTACT_TOPIC_IDS"), [...CONTACT_TOPIC_IDS]);
  assert.deepEqual(CONTACT_SERVICE_IDS, [...SERVICE_IDS, ...CONTACT_TOPIC_IDS]);
  assert.match(declarations, /CONTACT_SERVICE_IDS: readonly \[\.\.\.typeof SERVICE_IDS, \.\.\.typeof CONTACT_TOPIC_IDS\]/);
});
