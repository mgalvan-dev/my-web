import assert from "node:assert/strict";
import test from "node:test";

import { getArticleTranslation, getEditorialState } from "../src/data/editorial.mjs";

const article = (slug, locale, { draft = false, translationKey } = {}) => ({
  id: `${locale}/${slug}`,
  data: { slug, locale, draft, translationKey },
});

test("editorial state stays empty without articles", () => {
  assert.deepEqual(getEditorialState([]), { articles: [], locales: new Set() });
});

test("editorial state includes Spanish-only publications", () => {
  const state = getEditorialState([article("nota", "es")]);
  assert.deepEqual(state.articles.map(({ data }) => data.slug), ["nota"]);
  assert.deepEqual([...state.locales], ["es"]);
});

test("editorial state includes English-only publications", () => {
  const state = getEditorialState([article("note", "en")]);
  assert.deepEqual(state.articles.map(({ data }) => data.slug), ["note"]);
  assert.deepEqual([...state.locales], ["en"]);
});

test("editorial state records both published locales", () => {
  const state = getEditorialState([article("nota", "es"), article("note", "en")]);
  assert.equal(state.articles.length, 2);
  assert.deepEqual([...state.locales].sort(), ["en", "es"]);
});

test("translations are detected only among published, opposite-locale entries", () => {
  const translated = [article("nota", "es", { translationKey: "one" }), article("note", "en", { translationKey: "one" })];
  const state = getEditorialState(translated);
  assert.equal(getArticleTranslation(translated[0], state.articles), translated[1]);
  const untranslated = article("solo", "es", { translationKey: "alone" });
  assert.equal(getArticleTranslation(untranslated, [untranslated]), undefined);
  const spanish = article("otro", "es", { translationKey: "draft-only" });
  const draftTranslation = article("draft-note", "en", { draft: true, translationKey: "one" });
  const matchingDraft = article("draft-match", "en", { draft: true, translationKey: "draft-only" });
  assert.equal(getArticleTranslation(spanish, [spanish, draftTranslation, matchingDraft]), undefined);
});

test("drafts never enter public editorial state", () => {
  const state = getEditorialState([article("draft-es", "es", { draft: true }), article("published-en", "en")]);
  assert.deepEqual(state.articles.map(({ data }) => data.slug), ["published-en"]);
  assert.deepEqual([...state.locales], ["en"]);
});

test("the editorial source parser validates YAML and excludes drafts", async () => {
  const { mkdtemp, mkdir, writeFile, rm } = await import("node:fs/promises");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const { readEditorialSource } = await import("../src/data/editorial.mjs");
  const root = await mkdtemp(join(tmpdir(), "my-web-editorial-"));
  try {
    await mkdir(join(root, "nested"));
    await writeFile(join(root, "nested", "draft.md"), `---\ntitle: Draft\ndescription: Hidden\nslug: hidden\npublishedAt: 2026-01-01\nlocale: es\ncategory: software-engineering\ndraft: true\n---\nBody`);
    await writeFile(join(root, "published.md"), `---\ntitle: Published\ndescription: Public\nslug: public\npublishedAt: 2026-01-02\nlocale: en\ncategory: software-engineering\ndraft: false\n---\nBody`);
    const state = readEditorialSource(root);
    assert.deepEqual(state.articles.map(({ data }) => data.slug), ["public"]);
    assert.deepEqual([...state.locales], ["en"]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
