import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { partnerships } from "../src/data/partnerships.ts";
import { routes, getAlternates, getRoute } from "../src/data/routes.mjs";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const strings = (value) => (typeof value === "string" ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === "object" ? Object.values(value).flatMap(strings) : []);

test("the Spanish and English pages carry the approved metadata and hero copy", () => {
  const { es, en } = partnerships;
  assert.equal(es.metadata.title, "Socio tecnológico para agencias y estudios | mgalvan.dev");
  assert.equal(es.metadata.description, "Colaboramos con agencias, estudios de diseño y consultoras aportando desarrollo web y móvil, ingeniería de software e integraciones para proyectos digitales.");
  assert.equal(es.eyebrow, "COLABORACIONES TECNOLÓGICAS");
  assert.equal(es.title, "Tu visión. Nuestra ingeniería.");
  assert.equal(es.action, "Hablemos de cómo colaborar.");
  assert.equal(en.metadata.title, "Software Development Partner for Agencies | mgalvan.dev");
  assert.equal(en.metadata.description, "We partner with agencies, design studios and consultancies to deliver websites, mobile apps, custom software and integrations through project-based collaboration.");
  assert.equal(en.eyebrow, "DEVELOPMENT PARTNERSHIPS");
  assert.equal(en.title, "Your vision. Our engineering.");
  assert.equal(en.action, "Let's explore a partnership.");
  assert.ok(es.metadata.title.length <= 65 && en.metadata.title.length <= 65);
  assert.ok(es.metadata.description.length <= 170 && en.metadata.description.length <= 170);
});

test("the hero and the development mode name mobile app projects within a project-based collaboration", () => {
  const { es, en } = partnerships;
  assert.equal(es.intro, "Colaboramos con agencias, estudios y consultoras en proyectos de desarrollo web, aplicaciones móviles, software a medida e integraciones, aportando ingeniería y capacidad de implementación.");
  assert.equal(en.intro, "We partner with agencies, design studios and consultancies on websites, mobile apps, custom software and integrations, bringing engineering and implementation expertise.");
  assert.deepEqual(es.modes[0], ["Desarrollo para agencias", "Convertimos diseños, especificaciones y propuestas creativas en sitios web y aplicaciones web y móviles funcionales."]);
  assert.deepEqual(en.modes[0], ["Development for agencies", "We turn designs, specifications and creative proposals into working websites, web applications and mobile apps."]);
  assert.match(es.modesNote, /software a medida, incluidas las aplicaciones móviles,/);
  assert.match(en.modesNote, /custom software, including mobile apps,/);
  assert.equal(es.title, "Tu visión. Nuestra ingeniería.");
  assert.equal(en.title, "Your vision. Our engineering.");
});

test("every chapter keeps its approved heading and structure in both languages", () => {
  const expected = {
    es: ["Hay proyectos que necesitan capacidades complementarias.", "Distintas capacidades. Un mismo objetivo.", "Una forma de trabajar en conjunto.", "La ingeniería detrás de nuestro trabajo.", "Colaboraciones construidas sobre acuerdos claros.", "Construyamos el próximo proyecto juntos."],
    en: ["Some projects need complementary expertise.", "Different strengths. A shared goal.", "A shared way of working.", "The engineering behind our work.", "Partnerships built on clear agreements.", "Let's build the next project together."],
  };
  for (const lang of ["es", "en"]) {
    const t = partnerships[lang];
    assert.deepEqual([t.challenge, t.modesTitle, t.flowTitle, t.proofTitle, t.principlesTitle, t.closing], expected[lang], lang);
    assert.equal(t.situations.length, 5, `${lang} situations`);
    assert.equal(t.modes.length, 4, `${lang} modes`);
    assert.equal(t.flowSteps.length, 5, `${lang} flow`);
    assert.equal(t.principles.length, 6, `${lang} principles`);
    assert.equal(t.faq.length, 7, `${lang} faq`);
    assert.equal(t.proofCards.length, 2, `${lang} evidence`);
    assert.ok(t.flowCaption.length > 0 && t.flowTag.length > 0, `${lang} conceptual label`);
  }
  assert.equal(partnerships.es.closingBody, "Contanos qué estás construyendo, qué capacidades necesitás y cómo imaginás una colaboración.");
  assert.equal(partnerships.en.closingBody, "Tell us what you're building, what expertise you need and how you envision working together.");
});

test("the copy avoids positioning, guarantees and commercial claims that are not supported", () => {
  const banned = /independent studio|estudio independiente|freelanc|staff augmentation|outsourcing|24\s*\/\s*7|\bSLA\b|testimoni|garantiz|guarantee[sd]?\b|dedicated team|equipo dedicado|ilimitad|unlimited/i;
  for (const lang of ["es", "en"]) {
    const { principlesNote, ...claims } = partnerships[lang];
    assert.match(principlesNote, lang === "es" ? /no garantías automáticas/ : /not automatic guarantees/);
    for (const text of strings(claims)) assert.doesNotMatch(text, banned, `${lang}: ${text}`);
  }
});

test("the keyword hypotheses appear naturally in each language", () => {
  const es = strings(partnerships.es).join(" ").toLowerCase();
  const en = strings(partnerships.en).join(" ").toLowerCase();
  for (const phrase of ["socio tecnológico para agencias", "desarrollo web para agencias", "marca blanca", "white-label"]) assert.ok(es.includes(phrase), phrase);
  for (const phrase of ["software development partner for agencies", "web development for design agencies", "white-label"]) assert.ok(en.includes(phrase), phrase);
});

test("the evidence is limited to the studio's own work and never invents clients or results", () => {
  for (const lang of ["es", "en"]) {
    assert.deepEqual(partnerships[lang].proofCards.map(({ title }) => title), ["Marfen", "mgalvan.dev"]);
    assert.match(partnerships[lang].proofIntro, lang === "es" ? /trabajos propios/ : /our own work/);
    assert.doesNotMatch(strings(partnerships[lang]).join(" "), /\d+\s?%|\d+\+? clientes|\d+\+? clients|logos?\b/i);
  }
});

test("the routes are registered as one reciprocal indexable partnership identity", () => {
  const entries = routes.filter((route) => route.id === "partnership");
  assert.deepEqual(entries.map(({ lang, path }) => `${lang}:${path}`).sort(), ["en:/partnerships/", "es:/es/colaboraciones/"]);
  assert.ok(entries.every((route) => route.type === "partnership" && route.published && route.indexable));
  assert.deepEqual(getAlternates(getRoute("partnership", "es")), [
    { lang: "en", href: "/partnerships/" },
    { lang: "es", href: "/es/colaboraciones/" },
    { lang: "x-default", href: "/partnerships/" },
  ]);
});

test("the inventory has fourteen indexable commercial pages and two non-indexable CVs", () => {
  assert.equal(routes.filter((route) => route.published && route.indexable).length, 14);
  assert.deepEqual(routes.filter((route) => route.published && !route.indexable).map(({ id }) => id), ["cv", "cv"]);
});

test("the page reuses the shared footer behaviour and the existing contact form", async () => {
  const component = await read("src/components/partnerships/partnerships.astro");
  assert.match(component, /\?service=partnership#contact/);
  assert.match(component, /<footer class="foot">/);
  assert.doesNotMatch(component, /footer-reveal|IntersectionObserver\([^)]*foot/);
  assert.doesNotMatch(component, /<form|_actions/);
  const layout = await read("src/layouts/Layout.astro");
  assert.match(layout, /import "\.\.\/scripts\/footer-reveal"/);
});

test("both homes expose a crawlable contextual link to the partnership page without a new navigation item", async () => {
  const studio = await read("src/components/studio/studio.astro");
  assert.match(studio, /const partnershipHref = getRoute\("partnership", lang\)\.path;/);
  assert.match(studio, /href=\{partnershipHref\}/);
  assert.match(studio, /Conocé cómo colaboramos/);
  assert.match(studio, /See how we partner/);
  assert.match(studio, /<a href="#projects">\{t\.work\}<\/a><a href="#services">\{t\.services\}<\/a><a href="#about">\{t\.studio\}<\/a>/);
});

test("vercel.json sends baseline security headers for every path and keeps the robots rules", async () => {
  const { headers } = JSON.parse(await read("vercel.json"));
  const global = headers.filter(({ source, has }) => source === "/(.*)" && !has).flatMap((entry) => entry.headers);
  const value = (key) => global.find((header) => header.key === key)?.value;
  assert.equal(value("X-Content-Type-Options"), "nosniff");
  assert.equal(value("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(value("X-Frame-Options"), "SAMEORIGIN");
  assert.match(value("Permissions-Policy"), /camera=\(\)/);
  assert.ok(headers.some(({ source, has }) => source === "/(.*)" && has?.[0]?.value === "dev.mgalvan.dev"));
  assert.ok(headers.some(({ source }) => source === "/Marco-Galvan-CV-EN.pdf"));
});
