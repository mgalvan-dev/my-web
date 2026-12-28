import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { appliedAi } from "../src/data/applied-ai.ts";
import { routes, getAlternates, getRoute } from "../src/data/routes.mjs";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const strings = (value) => (typeof value === "string" ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === "object" ? Object.values(value).flatMap(strings) : []);

test("the Spanish and English pages carry the approved metadata and hero copy", () => {
  const { es, en } = appliedAi;
  assert.equal(es.metadata.title, "Inteligencia Artificial Aplicada para Empresas | mgalvan.dev");
  assert.equal(es.metadata.description, "Desarrollamos agentes, asistentes e integraciones de inteligencia artificial para transformar información y mejorar procesos, productos y sistemas empresariales.");
  assert.equal(es.eyebrow, "INTELIGENCIA ARTIFICIAL APLICADA");
  assert.equal(es.title, "Inteligencia artificial que resuelve problemas reales.");
  assert.equal(es.intro, "Integramos inteligencia artificial en productos, procesos y sistemas para transformar información en acciones útiles para tu negocio.");
  assert.equal(es.action, "Hablemos de cómo aplicar IA a tu negocio.");
  assert.equal(en.metadata.title, "Applied AI Development & Integration Services | mgalvan.dev");
  assert.equal(en.metadata.description, "We build AI agents, assistants and integrations that transform information and improve business processes, digital products and software systems.");
  assert.equal(en.eyebrow, "APPLIED ARTIFICIAL INTELLIGENCE");
  assert.equal(en.title, "Artificial intelligence that solves real problems.");
  assert.equal(en.action, "Let's explore how AI can help your business.");
  for (const lang of ["es", "en"]) {
    assert.ok(appliedAi[lang].metadata.title.length <= 65, `${lang} title`);
    assert.ok(appliedAi[lang].metadata.description.length <= 170, `${lang} description`);
  }
});

test("every chapter keeps its approved heading and structure in both languages", () => {
  const expected = {
    es: ["No todo problema necesita inteligencia artificial.", "Inteligencia aplicada donde aporta valor.", "Mucho más que un modelo de inteligencia artificial.", "Ingeniería antes que promesas.", "Empecemos por el problema, no por la tecnología."],
    en: ["Not every problem needs artificial intelligence.", "Intelligence where it creates value.", "More than just an AI model.", "Engineering before promises.", "Let's start with the problem, not the technology."],
  };
  for (const lang of ["es", "en"]) {
    const t = appliedAi[lang];
    assert.deepEqual([t.challenge, t.capsTitle, t.flowTitle, t.approachTitle, t.closing], expected[lang], lang);
    assert.equal(t.situations.length, 5);
    assert.equal(t.caps.length, 4);
    assert.equal(t.flowSteps.length, 5);
    assert.equal(t.approach.length, 7);
    assert.equal(t.faq.length, 8);
    assert.equal(t.sceneLabels.length, 8);
    assert.ok(t.flowTag.length > 0 && /concept/i.test(t.flowCaption));
  }
  assert.equal(appliedAi.es.closingBody, "Contanos qué proceso, producto o desafío querés mejorar. Evaluaremos dónde tiene sentido aplicar inteligencia artificial.");
  assert.equal(appliedAi.en.closingBody, "Tell us which process, product or challenge you want to improve. We'll explore where artificial intelligence can create meaningful value.");
});

test("the copy avoids unsupported promises, positioning and commercial claims", () => {
  const banned = /independent studio|estudio independiente|freelanc|chatbot|100\s?%|autónom[oa]s? sin|sin supervisión humana|reemplaz|sustitu|garantiz|guarantee[sd]?\b|ilimitad|unlimited|24\s*\/\s*7|certificad|cumplimos|we comply|testimoni|clientes como/i;
  for (const lang of ["es", "en"]) {
    for (const text of strings(appliedAi[lang])) assert.doesNotMatch(text, banned, `${lang}: ${text}`);
  }
});

test("the evidence section presents the studio's internal systems conceptually and attributes the founder's earlier work correctly", () => {
  const heading = { es: "Aplicamos inteligencia artificial en nuestra propia operación.", en: "We apply artificial intelligence to our own operations." };
  const eyebrow = { es: "INGENIERÍA EN LA PRÁCTICA · SISTEMAS PROPIOS", en: "ENGINEERING IN PRACTICE · INTERNAL SYSTEMS" };
  for (const lang of ["es", "en"]) {
    const t = appliedAi[lang];
    assert.equal(t.proofTitle, heading[lang]);
    assert.equal(t.proofLabel, eyebrow[lang]);
    assert.equal(t.opsPractices.length, 6);
    assert.equal(t.opsLabels.length, 5);
    assert.match(t.opsCaption, lang === "es" ? /Representación conceptual/ : /Conceptual representation/);
    assert.match(t.opsNote, lang === "es" ? /no proyectos realizados para clientes/ : /not projects carried out for clients/);
    assert.match(t.founderNote, lang === "es" ? /no son proyectos realizados por mgalvan\.dev para clientes/ : /not projects carried out by mgalvan\.dev for clients/);
    assert.deepEqual(t.proofItems.map(({ title }) => title), ["Andulia", "Estudialo AI"]);
    assert.match(t.proofItems[0].tag, /Helmcode, 2025/);
    assert.equal("marfen" in t, false);
    assert.doesNotMatch(strings(t).join(" "), /\d+\s?%|\d+\+? clientes|\d+\+? clients|ROI/i);
    const evidence = strings([t.proofLabel, t.proofTitle, t.proofIntro, t.opsTag, t.opsCaption, t.opsLabels, t.opsPractices, t.opsNote, t.founderLabel, t.founderNote, t.proofItems, t.engLabel, t.engLink]).join(" ");
    assert.doesNotMatch(evidence, /documentaci[oó]n|documentation|repositor|todavía no publicamos|do not yet publish|publish them|acceso|access/i);
    assert.doesNotMatch(strings(t.opsPractices).join(" "), /GPT|Claude|OpenAI|Anthropic|Gemini|Llama|Cursor|agente [A-Z]/);
  }
});

test("the routes are one reciprocal indexable service identity and the contact id is the existing ai id", () => {
  assert.deepEqual(routes.filter((route) => route.id === "applied-ai").map(({ lang, path }) => `${lang}:${path}`).sort(), ["en:/services/applied-ai/", "es:/es/servicios/inteligencia-artificial-aplicada/"]);
  assert.deepEqual(getAlternates(getRoute("applied-ai", "es")), [
    { lang: "en", href: "/services/applied-ai/" },
    { lang: "es", href: "/es/servicios/inteligencia-artificial-aplicada/" },
    { lang: "x-default", href: "/services/applied-ai/" },
  ]);
  assert.deepEqual(routes.filter((route) => route.published && !route.indexable).map(({ path }) => path), ["/cv/en/", "/cv/es/"]);
});

test("the page reuses the shared footer, the existing ai contact id and links to related services", async () => {
  const component = await read("src/components/applied-ai/applied-ai.astro");
  assert.match(component, /\?service=ai#contact/);
  assert.doesNotMatch(component, /<footer class="foot">|<header class="hdr/);
  assert.doesNotMatch(component, /footer-reveal|<form|_actions/);
  const layout = await read("src/layouts/Layout.astro");
  assert.match(layout, /<SiteHeader lang=\{lang\}/);
  assert.match(layout, /<SiteFooter lang=\{lang\}/);
  assert.match(component, /getRoute\("automation", lang\)/);
  assert.match(component, /getRoute\("custom-software", lang\)/);
  assert.match(component, /getRoute\("partnership", lang\)/);
  const studio = await read("src/components/studio/studio.astro");
  assert.doesNotMatch(studio, /getRoute\("applied-ai"|href=.*applied-ai/);
});
