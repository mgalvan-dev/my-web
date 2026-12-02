import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import test from "node:test";

import { CASE_PATHS, SERVICE_IDS } from "./fixtures/studio-contract.mjs";

const root = new URL("..", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const readJson = async (path) => JSON.parse(await read(path));
const exists = async (path) => stat(new URL(path, root)).then(() => true, () => false);
const listFiles = async (directory) => {
  const entries = await readdir(new URL(directory, root), { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = `${directory}/${entry.name}`;
      return entry.isDirectory() ? listFiles(path) : [path];
    }),
  );
  return nested.flat();
};

const homeRoutes = { en: "src/pages/index.astro", es: "src/pages/es/index.astro" };
const caseRoutes = { en: "src/pages/work/marfen/index.astro", es: "src/pages/es/trabajos/marfen/index.astro" };
const studio = await read("src/components/studio/studio.astro");
const studioCss = await read("src/components/studio/studio.module.css");
const studioCase = await read("src/components/studio-case/studio-case.astro");
const studioCaseCss = await read("src/components/studio-case/studio-case.module.css");
const contact = await read("src/components/contact-cta/contact-cta.astro");

test("both homes render the shared Studio component inside the localized layout", async () => {
  for (const [locale, path] of Object.entries(homeRoutes)) {
    const route = await read(path);
    assert.match(route, /<Studio dictionary=\{dictionary\} lang=\{config\.lang\} \/>/);
    assert.match(route, new RegExp(`lang:\\s*"${locale}" as const`));
    assert.match(route, /metadata:\s*dictionary\.metadata/);
    assert.match(route, new RegExp(`canonicalPath:\\s*"${locale === "en" ? "/" : "/es/"}"`));
    assert.match(route, /\{ lang: "en", href: "\/" \}/);
    assert.match(route, /\{ lang: "es", href: "\/es\/" \}/);
    assert.match(route, /\{ lang: "x-default", href: "\/" \}/);
    assert.match(route, /knowsAbout:\s*dictionary\.services\.items\.map/);
    assert.doesNotMatch(route, /<Header\b|<Hero\b|<ProblemSection\b|<Capabilities\b/);
    assert.doesNotMatch(route, /<Fit\b|<ProfessionalCase\b|<Journal\b/);
  }
});

test("the home exposes the historical anchors plus the contact target", () => {
  assert.match(studio, /href="#main"/);
  assert.match(studio, /<main id="main">/);
  for (const id of ["projects", "products", "services", "outcomes", "process", "about", "faq"]) {
    assert.match(studio, new RegExp(`id="${id}"`), id);
  }
  assert.match(contact, /<section id="contact"/);
  const projects = studio.indexOf('id="projects"');
  const services = studio.indexOf('id="services"');
  const about = studio.indexOf('id="about"');
  const contactCta = studio.indexOf("<ContactCta");
  assert.ok(projects > 0 && projects < services && services < about && about < contactCta);
  assert.match(studio, /<h2>\{t\.workTitle\}<\/h2>/);
});

test("only the hero renders an h1 and the case study keeps one top-level heading", async () => {
  assert.equal((studio.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((studioCase.match(/<h1\b/g) ?? []).length, 1);
  for (const path of [...Object.values(homeRoutes), ...Object.values(caseRoutes)]) {
    assert.doesNotMatch(await read(path), /<h1\b/, path);
  }
  assert.match(studio, /<h1>\{t\.title\}<\/h1>/);
  assert.match(studioCase, /<h1>\{content\.title\}/);
});

test("header and footer navigation keep the institutional order and language switch", () => {
  assert.match(studio, /href="#projects">\{t\.work\}<\/a><a href="#services">\{t\.services\}<\/a><a href="#about">\{t\.studio\}<\/a>/);
  assert.match(studio, /href="#contact"[^>]*data-analytics-placement="nav"/);
  assert.match(studio, /href=\{es \? "\/" : "\/es\/"\} hreflang=\{es \? "en" : "es"\} data-language-switch/);
  assert.match(studio, /document\.getElementById\(id\)/);
  assert.match(studio, /link\.hash = id/);
  assert.match(studio, /<nav aria-label=\{d\.footer\.navigationLabel\}><a href="#projects">\{t\.work\}<\/a><a href="#services">\{t\.services\}<\/a><a href="#about">\{t\.studio\}<\/a><a href="#contact">\{t\.contact\}<\/a>/);
});

test("the four service cards keep their ids, order and contextual inquiry", () => {
  assert.deepEqual(SERVICE_IDS, ["web", "software", "automation", "ai"]);
  assert.match(studio, /const ids = \["web", "software", "automation", "ai"\]/);
  assert.match(studio, /ids\.map\(\(id, i\) =>/);
  assert.match(studio, /href="#contact" data-service=\{id\}/);
  assert.match(studio, /aria-label=\{`\$\{t\.consult\}: \$\{names\[i\]\}`\}/);
  assert.match(studio, /data-analytics-event="service_cta_click" data-analytics-placement="service_card"/);
  assert.match(studio, /\{t\.maintenance\}/);
  assert.match(studio, /\{t\.aiPrinciple\}/);
});

test("Marfen links to the equivalent case page and its official product", () => {
  assert.match(studio, /href=\{es \? "\/es\/trabajos\/marfen\/" : "\/work\/marfen\/"\}/);
  assert.match(studio, /href="https:\/\/marfen\.com\.ar\/"/);
  assert.doesNotMatch(studio, /target="_blank"/);
  for (const path of ["/studio/marfen-report.webp", "/studio/marfen-pos.webp", "/studio/marfen-inventory.webp"]) {
    assert.match(studio, new RegExp(`src="${path}"[^>]*width="2880"`), path);
  }
  assert.match(studio, /src="\/studio\/founder-800\.webp" srcset="\/studio\/founder-400\.webp 400w, \/studio\/founder-800\.webp 800w"/);
  assert.match(studio, /width="1122" height="1402"/);
});

test("both case routes declare reciprocal asymmetric alternates and the shared component", async () => {
  for (const [locale, path] of Object.entries(caseRoutes)) {
    const route = await read(path);
    assert.match(route, new RegExp(`lang="${locale}"`));
    assert.match(route, new RegExp(`canonicalPath="${CASE_PATHS[locale]}"`));
    assert.match(route, /\{ lang: "en", href: "\/work\/marfen\/" \}/);
    assert.match(route, /\{ lang: "es", href: "\/es\/trabajos\/marfen\/" \}/);
    assert.match(route, /\{ lang: "x-default", href: "\/work\/marfen\/" \}/);
    assert.match(route, new RegExp(`<StudioCase lang="${locale}" \/>`));
    assert.doesNotMatch(route, /\/es\/work\/marfen\//);
    assert.doesNotMatch(route, /"\/trabajos\/marfen\/"/);
  }
  assert.match(studioCase, /href=\{es \? "\/work\/marfen\/" : "\/es\/trabajos\/marfen\/"\}/);
  assert.match(studioCase, /href=\{`\$\{home\}#projects`\}/);
  assert.match(studioCase, /href=\{`\$\{home\}#contact`\}/);
  assert.match(studioCase, /href="https:\/\/marfen\.com\.ar\/"/);
  assert.match(studioCase, /src="\/studio\/marfen-report\.webp"[^>]*fetchpriority="high"/);
  assert.match(studioCase, /src="\/studio\/marfen-mobile\.webp"[^>]*width="780" height="1688"[^>]*loading="lazy"/);
  assert.match(studioCase, /aria-label=\{labels\.experience\}/);
});

test("CV routes stay available without links from the institutional journey", async () => {
  for (const source of [studio, studioCase]) {
    assert.doesNotMatch(source, /cvUrl|CV_PATHS|resumeLabel|\/cv\//);
  }
  const consts = await read("src/consts.ts");
  assert.ok(consts.includes('en: "/Marco-Galvan-CV-EN.pdf"'));
  assert.ok(consts.includes('es: "/Marco-Galvan-CV-ES.pdf"'));
  assert.match(await read("src/pages/cv/en.astro"), /<CVLayout\b/);
  assert.match(await read("src/pages/cv/es.astro"), /<CVLayout\b/);
  const cvLayout = await read("src/layouts/CVLayout.astro");
  assert.match(cvLayout, /<meta name="robots" content="noindex, follow" \/>/);
  const config = await read("astro.config.mjs");
  assert.match(config, /pathname\.startsWith\("\/cv\/"\)/);
});

test("Astro stays static with the Vercel Action boundary, redirects and a bounded Action body", async () => {
  const [config, vercelConfig] = await Promise.all([read("astro.config.mjs"), readJson("vercel.json")]);
  assert.match(config, /output:\s*"static"/);
  assert.match(config, /adapter:\s*vercel\(\)/);
  assert.match(config, /actionBodySizeLimit:\s*32 \* 1024/);
  assert.match(config, /redirects:\s*\{\s*"\/en\/"\s*:\s*"\/"\s*,?\s*\}/);
  assert.doesNotMatch(config, /output:\s*"server"|server:\s*defer|ServerIsland/);
  assert.deepEqual(vercelConfig.redirects, [
    { source: "/en", destination: "/", permanent: true },
    { source: "/en/", destination: "/", permanent: true },
  ]);
  assert.equal((contact.match(/actions\.contact\(/g) ?? []).length, 1);
  assert.doesNotMatch(contact, /\/api\/contact|fetch\("https?:\/\/(?!marfen)/);
  assert.doesNotMatch(studio, /actions\.contact|RESEND_API_KEY|RESEND_FROM_EMAIL/);
});

test("the layout declares the studio organization, site, founder and Marfen application", async () => {
  const layout = await read("src/layouts/Layout.astro");
  for (const type of ["Organization", "WebSite", "Person", "SoftwareApplication"]) {
    assert.match(layout, new RegExp(`"@type": "${type}"`), type);
  }
  assert.match(layout, /name: "mgalvan\.dev"/);
  assert.match(layout, /publisher: \{ "@id": `\$\{SITE_URL\}\/#organization` \}/);
  assert.match(layout, /jobTitle: "Founder & Software Engineer"/);
  assert.match(layout, /creator: \{ "@id": `\$\{SITE_URL\}\/#organization` \}/);
  assert.match(layout, /sameAs: \[SOCIAL_LINKS\.linkedin, SOCIAL_LINKS\.github, SOCIAL_LINKS\.x\]/);
  assert.doesNotMatch(layout, /ProfilePage|worksFor/);
  assert.match(layout, /og:locale:alternate/);
  assert.match(layout, /<link rel="icon" type="image\/svg\+xml" href="\/studio\/bridge\.svg" \/>/);
});

test("motion stays CSS-only, reduced-motion aware and never hides content", async () => {
  assert.doesNotMatch(studio, /IntersectionObserver|requestAnimationFrame|setTimeout/);
  assert.doesNotMatch(studioCase, /IntersectionObserver|requestAnimationFrame|setTimeout/);
  assert.doesNotMatch(studioCss, /animation:|@keyframes/);
  assert.doesNotMatch(studioCaseCss, /animation:|@keyframes/);
  assert.match(await read("src/components/contact-cta/contact-cta.module.css"), /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(await read("src/layouts/Layout.astro"), /@media \(prefers-reduced-motion: reduce\)/);
});

test("responsive navigation and grids keep narrow fallbacks and touch targets", () => {
  assert.match(studioCss, /@media\(max-width:1024px\)/);
  assert.match(studioCss, /@media\(max-width:700px\)/);
  assert.match(studioCss, /\.serviceGrid\{grid-template-columns:repeat\(2,1fr\)\}/);
  assert.match(studioCss, /\.serviceGrid\{grid-template-columns:1fr\}/);
  assert.match(studioCss, /\.nav\{gap:17px;flex-wrap:wrap;font-size:12px\}/);
  assert.match(studioCss, /\.nav a,\.footer a:not\(\.brand\)\{display:inline-flex;align-items:center;min-width:44px;min-height:44px\}/);
  assert.match(studioCss, /\.shell\{width:calc\(100% - 40px\)\}/);
});

test("no page introduces excluded route families or manual API endpoints", async () => {
  const pageFiles = await listFiles("src/pages");
  for (const pageFile of pageFiles) {
    assert.doesNotMatch(
      pageFile,
      /(?:^|[/_.-])(?:servicios?|services?|blogs?|sectors?|sector|diagn[oó]sticos?|diagnostics?|pricing|precios)(?=$|[/_.-])/i,
    );
    assert.doesNotMatch(pageFile, /(?:^|\/)api(?:\/|$)/i);
  }
  for (const path of [
    "src/pages/es/work/marfen/index.astro",
    "src/pages/trabajos/marfen/index.astro",
  ]) {
    assert.equal(await exists(path), false, path);
  }
});

test("the home routes only depend on the studio composition and its shared contact", async () => {
  for (const path of Object.values(homeRoutes)) {
    const route = await read(path);
    assert.match(route, /import Studio from/);
    assert.match(route, /import Layout from/);
    assert.doesNotMatch(route, /professional-work|marfen-case|experience-summary|product-card/);
  }
  assert.match(studio, /import ContactCta from "\.\.\/contact-cta\/contact-cta\.astro"/);
  assert.doesNotMatch(studio, /import .*marfen-case/);
  assert.match(studio, /<ContactCta dictionary=\{d\.contact\} services=\{d\.services\.items\} lang=\{lang\} \/>/);
});
