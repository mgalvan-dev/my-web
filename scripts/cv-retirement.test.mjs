import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

import { routes } from "../src/data/routes.mjs";

const readJson = async (path) => JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), "utf8"));
const exists = async (path) => access(new URL(`../${path}`, import.meta.url)).then(() => true, () => false);
const retiredPaths = [
  "/cv/en/",
  "/cv/es/",
  "/Marco-Galvan-CV-EN.pdf",
  "/Marco-Galvan-CV-ES.pdf",
];

 test("all four former CV URLs have exact HTTP 410 rules and no redirects", async () => {
  const { routes: rules, redirects } = await readJson("vercel.json");
  const gone = rules.filter(({ status }) => status === 410);
  for (const path of retiredPaths) {
    assert.ok(gone.some(({ src }) => new RegExp(src).test(path)), path);
    assert.equal(redirects.some(({ source }) => source === path || source === path.replace(/\/$/, "")), false, path);
  }
  assert.equal(gone.length, 14);
});

test("CV routes, source, PDFs and the CV-only social card are absent from the current tree", async () => {
  assert.ok(routes.every(({ path, type }) => type !== "cv" && !path.startsWith("/cv/")));
  for (const path of [
    "src/data/cv",
    "src/pages/cv",
    "src/components/cv",
    "src/layouts/CVLayout.astro",
    "src/layouts/CVLayout.module.css",
    "scripts/export-cv.mjs",
    "public/Marco-Galvan-CV-EN.pdf",
    "public/Marco-Galvan-CV-ES.pdf",
    "public/social/og-software-studio-v2.png",
  ]) assert.equal(await exists(path), false, path);
});

test("public home links stay on professional profiles and offer contact, not CV downloads", async () => {
  const home = await readFile(new URL("../src/components/studio/studio.astro", import.meta.url), "utf8");
  const constants = await readFile(new URL("../src/consts.ts", import.meta.url), "utf8");
  const english = await readFile(new URL("../src/dictionaries/en.json", import.meta.url), "utf8");
  const spanish = await readFile(new URL("../src/dictionaries/es.json", import.meta.url), "utf8");
  const packageJson = await readJson("package.json");
  assert.match(home, /href=\{SOCIAL_LINKS\.linkedin\}/);
  assert.match(home, /href=\{SOCIAL_LINKS\.github\}/);
  assert.match(home, /href=\{SOCIAL_LINKS\.x\}/);
  assert.match(home, /href="#contact"[^>]*data-analytics-placement="about"/);
  assert.doesNotMatch(home + constants + english + spanish, /Marco-Galvan-CV|cvMail|cvSubject|href=.*\.pdf/i);
  assert.ok(Object.keys(packageJson.scripts).every((script) => !script.startsWith("export:cv")));
});
