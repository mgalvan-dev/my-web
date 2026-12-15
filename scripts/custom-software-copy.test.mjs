import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { customSoftware } from "../src/data/custom-software.ts";
import { routes } from "../src/data/routes.mjs";
import { SERVICE_IDS } from "../src/data/service-ids.mjs";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const strings = (value) => (typeof value === "string" ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === "object" ? Object.values(value).flatMap(strings) : []);

test("the metadata keeps the custom software title and names web and mobile applications", () => {
  const { es, en } = customSoftware;
  assert.equal(es.metadata.title, "Desarrollo de software a medida para empresas | mgalvan.dev");
  assert.equal(es.metadata.description, "Diseñamos y desarrollamos software a medida, sistemas de gestión y aplicaciones web y móviles para empresas que necesitan simplificar sus operaciones y crecer.");
  assert.equal(en.metadata.title, "Custom Software Development for Businesses | mgalvan.dev");
  assert.equal(en.metadata.description, "We design and build custom software, internal tools, and web and mobile applications that help businesses simplify operations and support sustainable growth.");
  for (const lang of ["es", "en"]) {
    assert.ok(customSoftware[lang].metadata.title.length <= 65, `${lang} title`);
    assert.ok(customSoftware[lang].metadata.description.length <= 160, `${lang} description`);
  }
});

test("the hero keeps its approved message and lists mobile applications among what we build", () => {
  const { es, en } = customSoftware;
  assert.equal(es.eyebrow, "Desarrollo de software a medida");
  assert.equal(es.title, "Software que se adapta a tu negocio. No al revés.");
  assert.equal(es.intro, "Diseñamos y desarrollamos sistemas, herramientas internas y aplicaciones web y móviles para resolver las necesidades específicas de tu empresa.");
  assert.equal(en.eyebrow, "Custom software development");
  assert.equal(en.title, "Software built around your business. Not the other way around.");
  assert.equal(en.intro, "We design and build systems, internal tools, and web and mobile applications around the way your business works.");
});

test("the four approved capabilities and their order stay unchanged", () => {
  assert.deepEqual(customSoftware.es.capabilities.map(([title]) => title), ["Sistemas de gestión", "Aplicaciones web", "Herramientas internas", "Plataformas digitales"]);
  assert.deepEqual(customSoftware.en.capabilities.map(([title]) => title), ["Business management systems", "Custom web applications", "Internal tools", "Digital products and platforms"]);
});

test("the mobile chapter presents connected iOS and Android applications as a complete solution", () => {
  const { es, en } = customSoftware;
  assert.equal(es.mobile.label, "Desarrollo de aplicaciones móviles");
  assert.equal(es.mobile.title, "Aplicaciones móviles conectadas con tu negocio.");
  assert.equal(es.mobile.body, "Desarrollamos aplicaciones multiplataforma para iOS y Android que se integran con tus sistemas, procesos y operaciones. Desde la experiencia móvil hasta el backend y las herramientas de administración, construimos soluciones completas y preparadas para evolucionar.");
  assert.equal(en.mobile.label, "Mobile app development");
  assert.equal(en.mobile.title, "Mobile apps connected to your business.");
  assert.equal(en.mobile.body, "We develop cross-platform apps for iOS and Android that integrate with your systems, processes and operations. From the mobile experience to the backend and admin tools, we build complete solutions designed to evolve.");
  assert.deepEqual(es.mobile.cases.map(([title]) => title), ["Equipos comerciales y de campo", "Operaciones y gestión de servicios", "Experiencias para tus clientes"]);
  assert.deepEqual(en.mobile.cases.map(([title]) => title), ["Sales and field teams", "Operations and service management", "Customer experiences"]);
  for (const lang of ["es", "en"]) {
    assert.ok(customSoftware[lang].mobile.cases.every(([title, body]) => title.length > 0 && body.length > 0 && body.length <= 110), `${lang} cases`);
    assert.ok(customSoftware[lang].mobile.action.length > 0, `${lang} action`);
  }
});

test("the mobile copy claims neither platform-specific native development, web-app modalities, own mobile products nor invented proof", () => {
  const banned = /nativ|Swift|Kotlin|\bPWA\b|progressive web|Marfen|\bReact\b|\bExpo\b|freelanc|independ|garantiz|guarantee|\d+\s?%|testimoni|clientes como|clients such as/i;
  for (const lang of ["es", "en"]) {
    for (const text of strings(customSoftware[lang].mobile)) assert.doesNotMatch(text, banned, `${lang}: ${text}`);
  }
});

test("the FAQ explains when a cross-platform mobile app fits better than a responsive web application", () => {
  const expected = {
    es: ["¿Conviene una aplicación móvil o una aplicación web?", "Depende de cómo y dónde se va a usar. Una aplicación móvil multiplataforma para iOS y Android conviene cuando se usa con frecuencia desde el teléfono o necesita aprovechar funciones del dispositivo; si se usa principalmente desde el navegador, una aplicación web responsiva puede ser suficiente. Lo evaluamos antes de proponer una solución."],
    en: ["Should we build a mobile app or a web application?", "It depends on how and where it will be used. A cross-platform mobile app for iOS and Android makes sense when people use it often on their phones or it needs device features; if it is mainly used in a browser, a responsive web application may be enough. We assess this before proposing a solution."],
  };
  for (const lang of ["es", "en"]) {
    const { faq } = customSoftware[lang];
    assert.equal(faq.length, 7, `${lang} faq`);
    assert.deepEqual(faq[3], expected[lang], `${lang} mobile question`);
  }
});

test("mobile development stays inside custom software without a new service, contact intent or route", async () => {
  assert.deepEqual([...SERVICE_IDS], ["web", "automation", "software", "ai", "maintenance", "partnership"]);
  assert.equal(routes.filter((route) => route.published && route.indexable).length, 14);
  assert.ok(routes.every(({ id, path }) => !/mobile|movil|móvil|apps?\b/i.test(`${id} ${path}`)));
  const component = await read("src/components/custom-software/custom-software.astro");
  assert.match(component, /<section class="software-mobile[^"]*" aria-labelledby="mobile-title">/);
  assert.match(component, /<a class="lnk lnk--out" href=\{contact\}>\{content\.mobile\.action\}/);
  assert.match(component, /const contact = `\$\{home\}\?service=software#contact`;/);
});
