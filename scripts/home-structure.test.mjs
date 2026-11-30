import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import test from "node:test";

import { SPEC_ORDER } from "./fixtures/website-spec.mjs";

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
const sectionComponents = {
  outcomes: "src/components/problem/problem.astro",
  services: "src/components/capabilities/capabilities.astro",
  projects: "src/components/professional-work/professional-work.astro",
  products: "src/components/featured/featured.astro",
  process: "src/components/process/process.astro",
  about: "src/components/experience-summary/experience-summary.astro",
  faq: "src/components/faq/faq.astro",
  contact: "src/components/contact-cta/contact-cta.astro",
};

test("Home routes render the approved section order with the matching dictionaries", async () => {
  for (const [locale, path] of Object.entries(homeRoutes)) {
    const route = await read(path);
    const markers = [
      "<Header",
      "<Hero dictionary={dictionary.hero}",
      "<ProblemSection dictionary={dictionary.outcomes}",
      "<Capabilities dictionary={dictionary.services}",
      "<ProfessionalWork dictionary={dictionary.projects}",
      "<Featured dictionary={dictionary.products}",
      "<Process dictionary={dictionary.process}",
      "<ExperienceSummary dictionary={dictionary.about}",
      "<Faq dictionary={dictionary.faq}",
      "<ContactCta dictionary={dictionary.contact} services={dictionary.services.items}",
      "<Footer",
    ];
    const positions = markers.map((marker) => route.indexOf(marker));
    assert.ok(positions.every((position) => position >= 0), `${path} is missing a section`);
    assert.deepEqual([...positions].sort((a, b) => a - b), positions, `${path} order`);
    assert.match(route, new RegExp(`lang:\\s*"${locale}" as const`));
    assert.match(route, /dictionary\.navigation\.skipLink/);
    assert.doesNotMatch(route, /<Fit\b|<ProfessionalCase\b|<Journal\b/);
  }
});

test("each section exposes the logical anchor from the specification", async () => {
  for (const id of SPEC_ORDER) {
    const source = await read(sectionComponents[id]);
    assert.match(source, new RegExp(`<section\\b[^>]*\\bid="${id}"`), id);
    assert.match(source, new RegExp(`aria-labelledby="${id}-title"`), id);
  }
});

test("only the hero renders an h1 and the product case sits below its section heading", async () => {
  const hero = await read("src/components/hero/hero.astro");
  assert.equal((hero.match(/<h1\b/g) ?? []).length, 1);
  for (const path of [...Object.values(sectionComponents), "src/components/marfen-case/marfen-case.astro"]) {
    assert.doesNotMatch(await read(path), /<h1\b/, path);
  }
  const marfen = await read("src/components/marfen-case/marfen-case.astro");
  assert.match(marfen, /<h3 id="marfen-case-title"/);
  assert.doesNotMatch(marfen, /<h2\b/);
});

test("hero sends the primary call to contact and the secondary call to services", async () => {
  const hero = await read("src/components/hero/hero.astro");
  const primary = hero.indexOf('href="#contact"');
  const secondary = hero.indexOf('href="#services"');
  assert.ok(primary > 0 && secondary > primary);
  assert.ok(hero.indexOf("dictionary.primaryCta") > primary && hero.indexOf("dictionary.primaryCta") < secondary);
});

test("header and footer navigation follow the approved order", async () => {
  const [navbar, footer, header] = await Promise.all([
    read("src/components/navbar/navbar.astro"),
    read("src/components/footer/footer.astro"),
    read("src/components/header/header.astro"),
  ]);
  const anchors = (source) => [...source.matchAll(/href="(#[a-z]+)"/g)].map(([, anchor]) => anchor);
  assert.deepEqual(anchors(navbar), ["#services", "#projects", "#products", "#about", "#contact"]);
  assert.deepEqual(anchors(footer), ["#services", "#projects", "#products", "#about", "#contact"]);
  assert.match(header, /homeHref/);
  assert.match(footer, /homeHref/);
  assert.match(footer, /aria-label=\{dictionary\.navigationLabel\}/);
  assert.doesNotMatch(navbar, /SOCIAL_LINKS|cvUrl|CV_PATHS/);
  assert.match(footer, /SOCIAL_LINKS/);
});

test("responsive navigation keeps its viewport sync and closes on internal anchors", async () => {
  const navbar = await read("src/components/navbar/navbar.astro");
  assert.match(navbar, /<details[^>]*\sopen(?:\s|>)/);
  assert.match(navbar, /matchMedia\("\(width <= 880px\)"\)/);
  assert.match(navbar, /menu\.open = !mobileViewport\.matches/);
  assert.match(navbar, /mobileViewport\.addEventListener\("change", syncMenuState\)/);
  assert.match(navbar, /if \(mobileViewport\.matches\) menu\.open = false/);
  assert.match(navbar, /event\.key !== "Escape"/);
  assert.match(navbar, /menu\.querySelector\("summary"\)\?\.focus\(\)/);
  assert.match(navbar, /addEventListener\("focusout"/);
  assert.doesNotMatch(navbar, /preventDefault/);
});

test("language switches keep the current section when the target page has it", async () => {
  const [navbar, footer] = await Promise.all([
    read("src/components/navbar/navbar.astro"),
    read("src/components/footer/footer.astro"),
  ]);
  for (const source of [navbar, footer]) {
    assert.match(source, /hreflang=\{language\}/);
    assert.match(source, /data-language-switch/);
  }
  assert.match(navbar, /aria-label=\{dictionary\.languageLabel\}/);
  assert.match(footer, /aria-label=\{navigation\.languageLabel\}/);
  assert.match(navbar, /closest\("a\[data-language-switch\]"\)/);
  assert.match(navbar, /document\.getElementById\(sectionId\)/);
  assert.match(navbar, /languageLink\.hash = sectionId/);
});

test("service cards offer a contextual inquiry that preselects the service", async () => {
  const services = await read("src/components/capabilities/capabilities.astro");
  assert.match(services, /dictionary\.items\.map/);
  assert.match(services, /href="#contact"\s+data-service=\{item\.id\}/);
  assert.match(services, /aria-label=\{`\$\{item\.cta\}: \$\{item\.title\}`\}/);
  assert.match(services, /class=\{styles\.section_cta\}\s+href="#contact"/);
});

test("projects link Marfen to the products section instead of repeating it", async () => {
  const projects = await read("src/components/professional-work/professional-work.astro");
  assert.match(projects, /href="#products"/);
  assert.match(projects, /<ProductCard\b/);
  assert.doesNotMatch(projects, /target="_blank"/);
});

test("product cards keep a single semantic link only when a URL exists", async () => {
  const productCard = await read("src/components/product-card/product-card.astro");
  assert.match(productCard, /<article/);
  assert.equal((productCard.match(/<a\b/g) ?? []).length, 1);
  assert.match(productCard, /target=["']_blank["']/);
  assert.match(productCard, /rel=["']noopener noreferrer["']/);
  const [linkedBranch, staticBranch] = productCard.split(") : (");
  assert.match(linkedBranch, /<a[\s\S]*dictionary\.linkLabel[\s\S]*<\/a>/);
  assert.doesNotMatch(staticBranch, /<a\b|dictionary\.linkLabel/);
});

test("sections outside the approved architecture are gone", async () => {
  for (const path of [
    "src/components/fit/fit.astro",
    "src/components/professional-case/professional-case.astro",
  ]) {
    assert.equal(await exists(path), false, path);
  }
  const model = await read("src/models/dictionary.model.ts");
  assert.doesNotMatch(model, /professionalCase|FitContent|selectedWork|experienceSummary|capabilities/);
});

test("process keeps its step numbers while sections avoid decorative indexes", async () => {
  const process = await read("src/components/process/process.astro");
  assert.match(process, /<span class=\{styles\.number\} aria-hidden="true">\{step\.number\}<\/span>/);
  for (const path of Object.values(sectionComponents)) {
    assert.doesNotMatch(await read(path), /class=\{styles\.kicker\}>\s*\d{2}\s*<\/p>/, path);
  }
  assert.doesNotMatch(await read(sectionComponents.services), /class=\{styles\.number\}|padStart\(2, "0"\)/);
});

test("the X profile link and card handles point to the same account", async () => {
  const [consts, layout, footer] = await Promise.all([
    read("src/consts.ts"),
    read("src/layouts/Layout.astro"),
    read("src/components/footer/footer.astro"),
  ]);
  assert.match(consts, /x: "https:\/\/x\.com\/mgalvan_dev"/);
  assert.match(layout, /<meta name="twitter:site" content=\{xHandle\} \/>/);
  assert.match(layout, /<meta name="twitter:creator" content=\{xHandle\} \/>/);
  assert.doesNotMatch(`${consts}\n${layout}`, /MarcoGal4/);
  assert.match(footer, /href=\{SOCIAL_LINKS\.x\}/);
});

test("CV routes stay available without links from the Home journey", async () => {
  const sources = await Promise.all([
    ...Object.values(homeRoutes),
    "src/components/header/header.astro",
    "src/components/navbar/navbar.astro",
    "src/components/footer/footer.astro",
    "src/components/experience-summary/experience-summary.astro",
  ].map(read));
  for (const source of sources) assert.doesNotMatch(source, /cvUrl|CV_PATHS|resumeLabel|\/cv\//);
  const consts = await read("src/consts.ts");
  assert.ok(consts.includes('en: "/Marco-Galvan-CV-EN.pdf"'));
  assert.ok(consts.includes('es: "/Marco-Galvan-CV-ES.pdf"'));
  assert.match(await read("src/pages/cv/en.astro"), /<CVLayout\b/);
  assert.match(await read("src/pages/cv/es.astro"), /<CVLayout\b/);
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
});

test("Home pages keep canonical URLs and reciprocal alternates", async () => {
  for (const [locale, path] of Object.entries(homeRoutes)) {
    const route = await read(path);
    assert.match(route, /metadata:\s*dictionary\.metadata/);
    assert.match(route, new RegExp(`canonicalPath:\\s*"${locale === "en" ? "/" : "/es/"}"`));
    assert.match(route, /\{ lang: "en", href: "\/" \}/);
    assert.match(route, /\{ lang: "es", href: "\/es\/" \}/);
    assert.match(route, /\{ lang: "x-default", href: "\/" \}/);
    assert.match(route, /knowsAbout:\s*dictionary\.services\.items\.map/);
  }
  const layout = await read("src/layouts/Layout.astro");
  assert.match(layout, /og:locale:alternate/);
  assert.match(layout, /headline:\s*"Marco Galván \| " \+ role/);
  assert.match(layout, /jobTitle:\s*role/);
  assert.doesNotMatch(layout, /worksFor/);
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
});

test("motion stays CSS-only, visible by default and reduced-motion aware", async () => {
  const [hero, cards, contact, services, nav, marfen, scripts] = await Promise.all([
    read("src/components/hero/hero.module.css"),
    read("src/components/product-card/product-card.module.css"),
    read("src/components/contact-cta/contact-cta.module.css"),
    read("src/components/capabilities/capabilities.module.css"),
    read("src/components/navbar/navbar.module.css"),
    read("src/components/marfen-case/marfen-case.module.css"),
    Promise.all([...Object.values(homeRoutes), ...Object.values(sectionComponents)].map(read)),
  ]);
  assert.match(hero, /animation:\s*hero-enter 320ms/);
  for (const css of [hero, cards, contact, services]) {
    assert.match(css, /translateY\(-2px\)/);
    assert.match(css, /prefers-reduced-motion:\s*no-preference/);
    assert.match(css, /prefers-reduced-motion:\s*reduce/);
  }
  assert.match(nav, /transition:\s*color 160ms/);
  assert.match(marfen, /transition:\s*border-color 160ms/);
  assert.doesNotMatch(scripts.join("\n"), /IntersectionObserver|requestAnimationFrame/);
});
