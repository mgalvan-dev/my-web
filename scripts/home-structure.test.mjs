import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import test from "node:test";

import { CASE_PATHS } from "./fixtures/studio-contract.mjs";
import { getRoute, getAlternates, getContactService } from "../src/data/routes.mjs";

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
const arcos = await read("src/styles/arcos.css");
const motionCss = await read("src/styles/motion.css");
const motionScript = await read("src/scripts/motion.ts");
const studioCase = await read("src/components/studio-case/studio-case.astro");
const siteHeader = await read("src/components/site-chrome/SiteHeader.astro");
const siteFooter = await read("src/components/site-chrome/SiteFooter.astro");
const products = await read("src/data/products.ts");
const contact = await read("src/components/contact-cta/contact-cta.astro");

test("both homes render the shared Studio component inside the localized layout", async () => {
  for (const [locale, path] of Object.entries(homeRoutes)) {
    const route = await read(path);
    assert.match(route, /<Studio dictionary=\{dictionary\} lang=\{config\.lang\} \/>/);
    assert.match(route, new RegExp(`lang:\\s*"${locale}" as const`));
    assert.match(route, /metadata:\s*dictionary\.metadata/);
    assert.match(route, /canonicalPath:\s*getRoute\("home"/);
    assert.equal(getRoute("home", locale).path, locale === "en" ? "/" : "/es/");
    assert.equal(getAlternates(getRoute("home", locale)).length, 3);
    assert.match(route, /knowsAbout:\s*Object\.values\(dictionary\.home\.engineering\.items\)/);
    assert.doesNotMatch(route, /<Header\b|<Hero\b|<ProblemSection\b|<Capabilities\b/);
    assert.doesNotMatch(route, /<Fit\b|<ProfessionalCase\b|<Journal\b/);
  }
});

test("the home exposes the historical anchors plus the contact target", () => {
  assert.match(siteHeader, /href="#main"/);
  assert.match(studio, /<main id="main">/);
  for (const id of ["projects", "products", "services", "outcomes", "process", "about", "articles", "faq"]) {
    assert.match(studio, new RegExp(`id="${id}"`), id);
  }
  assert.match(contact, /<section id="contact"/);
  const projects = studio.indexOf('id="projects"');
  const services = studio.indexOf('id="services"');
  const about = studio.indexOf('id="about"');
  const contactCta = studio.indexOf("<ContactCta");
  assert.ok(projects > 0 && projects < services && services < about && about < contactCta);
  assert.match(studio, /<h2 id="work-title" data-split><Split text=\{projects\.title\} \/><\/h2>/);
});

test("only the hero renders an h1 and the case study keeps one top-level heading", async () => {
  assert.equal((studio.match(/<h1\b/g) ?? []).length, 1);
  assert.equal((studioCase.match(/<h1\b/g) ?? []).length, 1);
  for (const path of [...Object.values(homeRoutes), ...Object.values(caseRoutes)]) {
    assert.doesNotMatch(await read(path), /<h1\b/, path);
  }
  assert.match(studio, /<h1 id="hero-title"><Split text=\{hero\.title\} \/><\/h1>/);
  assert.match(studioCase, /<h1 data-vt="title"[^>]*>\{productLocale\.title\}/);
});

test("header and footer share personal section links and preserve language switching", () => {
  assert.deepEqual([...siteHeader.matchAll(/id: "(projects|articles|about)", href: sectionHref\("[^\"]+"\), label: navigation\.([^,]+),/g)].map(([, id, label]) => [id, label]),
    [["projects", "products"], ["articles", "articles"], ["about", "about"]]);
  assert.match(siteHeader, /sectionHref\("contact"\)[\s\S]*data-analytics-placement="nav"/);
  assert.match(siteHeader, /href=\{languageHref\} hreflang=\{translation\?\.lang/);
  assert.match(siteHeader, /document\.getElementById\(id\)/);
  assert.match(siteHeader, /link\.hash = id/);
  assert.match(siteFooter, /href=\{sectionHref\(id\)\}/);
  assert.match(siteFooter, /footer\.navigationLabel/);
});

test("the shared header retains historical service contact intent from each localized route", () => {
  const expected = {
    "custom-software": "software",
    automation: "automation",
    "applied-ai": "ai",
    "web-development": "web",
    partnership: "partnership",
  };
  for (const [routeId, service] of Object.entries(expected)) {
    for (const locale of ["en", "es"]) {
      assert.equal(getContactService(getRoute(routeId, locale).path), service);
    }
  }
  assert.equal(getContactService("/work/marfen/"), undefined);
});

test("the engineering selector retains its animated graphics and accessible controls", () => {
  assert.match(studio, /const graphics = \["web", "software", "automation", "ai"\]/);
  assert.match(studio, /graphics\.map\(\(id, i\) =>/);
  assert.match(studio, /<ServiceGraphics id=\{id\} \/>/);
  assert.match(studio, /aria-expanded=.*aria-controls=\{\x60svc-panel-\$\{id\}\x60\}/);
  assert.match(studio, /\{engineering\.note\}/);
  assert.doesNotMatch(studio, /service_cta_click|href=\{\w+Href\}[^>]*Explore the service/);
});

test("Marfen links to the equivalent case page and its official product", () => {
  assert.match(studio, /const caseHref = marfenProduct\.caseStudyPath\?\.\[lang\] \?\? getRoute\("marfen", lang\)\.path/);
  assert.match(studio, /href=\{caseHref\}/);
  assert.match(studio, /href=\{marfenProduct\.website\}/);
  assert.match(studio, /href="#services">\{marfen\.skipLabel\}/);
  assert.equal((studio.match(/target="_blank"/g) ?? []).length, 3);
  assert.equal((studio.match(/rel="noopener noreferrer"/g) ?? []).length, 3);
  for (const base of ["/studio/marfen-pos", "/studio/marfen-inventory", "/studio/marfen-report"]) {
    assert.ok(products.includes(`base: "${base}"`), base);
  }
  assert.match(studio, /srcset=\{srcset\(shot\.base\)\} sizes=\{shotSizes\}/);
  assert.match(studio, /loading="lazy" decoding="async" data-stage-img/);
  assert.doesNotMatch(studio, /fetchpriority="high"/);
  assert.match(studio, /src="\/studio\/founder-800\.webp" srcset="\/studio\/founder-400\.webp 400w, \/studio\/founder-800\.webp 800w"/);
  assert.match(studio, /width="1122" height="1402"/);
});

test("both case routes declare reciprocal asymmetric alternates and the shared component", async () => {
  for (const [locale, path] of Object.entries(caseRoutes)) {
    const route = await read(path);
    assert.match(route, new RegExp(`lang="${locale}"`));
    assert.match(route, /canonicalPath=\{getRoute\("marfen"/);
    assert.equal(getRoute("marfen", locale).path, CASE_PATHS[locale]);
    assert.equal(getAlternates(getRoute("marfen", locale)).length, 3);
    assert.match(route, new RegExp(`<StudioCase lang="${locale}" \/>`));
    assert.doesNotMatch(route, /\/es\/work\/marfen\//);
    assert.doesNotMatch(route, /"\/trabajos\/marfen\/"/);
  }
  assert.match(siteHeader, /active: page === "case"/);
  assert.match(studioCase, /href=\{`\$\{home\}#contact`\}/);
  assert.match(studioCase, /href=\{product\.website\}/);
  assert.match(studioCase, /productLocale\.images\.screenshots\[0\]\.base/);
  assert.match(studioCase, /productLocale\.images\.mobile\.src/);
  assert.match(studioCase, /fetchpriority="high"/);
  assert.match(studioCase, /width=\{productLocale\.images\.mobile\.width\}/);
  assert.match(studioCase, /aria-label=\{labels\.experience\}/);
});

test("CV routes stay available and the home offers a private CV request", async () => {
  for (const source of [studio, studioCase]) {
    assert.doesNotMatch(source, /cvUrl|CV_PATHS|resumeLabel|\/cv\//);
  }
  assert.match(studio, /href=\{cvMail\}>\{about\.primaryCta\}/);
  const consts = await read("src/consts.ts");
  assert.ok(consts.includes('en: "/Marco-Galvan-CV-EN.pdf"'));
  assert.ok(consts.includes('es: "/Marco-Galvan-CV-ES.pdf"'));
  assert.match(await read("src/pages/cv/en.astro"), /<CVLayout\b/);
  assert.match(await read("src/pages/cv/es.astro"), /<CVLayout\b/);
  const cvLayout = await read("src/layouts/CVLayout.astro");
  assert.match(cvLayout, /<meta name="robots" content="noindex, follow" \/>/);
  const config = await read("astro.config.mjs");
  assert.match(config, /route\.published && route\.indexable/);
  assert.equal(getRoute("cv", "en").indexable, false);
  assert.equal(getRoute("cv", "es").indexable, false);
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
    { source: "/index.html", destination: "/", permanent: true },
    { source: "/:path*/index.html", destination: "/:path*/", permanent: true },
  ]);
  assert.equal((contact.match(/actions\.contact\(/g) ?? []).length, 1);
  assert.doesNotMatch(contact, /\/api\/contact|fetch\("https?:\/\/(?!marfen)/);
  assert.doesNotMatch(studio, /actions\.contact|RESEND_API_KEY|RESEND_FROM_EMAIL/);
});

test("the layout links the site and Marfen to Marco without employer or studio entities", async () => {
  const layout = await read("src/layouts/Layout.astro");
  for (const type of ["WebSite", "Person", "SoftwareApplication"]) {
    assert.match(layout, new RegExp(`"@type": "${type}"`), type);
  }
  assert.match(layout, /name: "mgalvan\.dev"/);
  assert.match(layout, /publisher: \{ "@id": personId \}/);
  assert.match(layout, /jobTitle: PERSONAL_ROLE/);
  assert.match(layout, /creator: \{ "@id": personId \}/);
  assert.match(layout, /sameAs: \[SOCIAL_LINKS\.linkedin, SOCIAL_LINKS\.github, SOCIAL_LINKS\.x\]/);
  assert.doesNotMatch(layout, /ProfilePage|worksFor|"@type": "Organization"/);
  assert.match(layout, /og:locale:alternate/);
  assert.match(layout, /<link rel="icon" type="image\/svg\+xml" href="\/studio\/bridge\.svg" \/>/);
});

test("motion is token-driven, reduced-motion aware, passive and never hides content without JavaScript", async () => {
  assert.doesNotMatch(studio, /IntersectionObserver|requestAnimationFrame|setTimeout/);
  assert.doesNotMatch(studioCase, /IntersectionObserver|requestAnimationFrame|setTimeout/);
  assert.match(motionCss, /--ease-out:/);
  assert.match(motionCss, /--t-hero:/);
  assert.match(motionCss, /@media \(prefers-reduced-motion: no-preference\)[\s\S]*@view-transition[\s\S]*navigation: auto/);
  assert.doesNotMatch(arcos, /--ease-out:|--t-hero:/);
  assert.match(arcos, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(arcos, /@media \(prefers-reduced-motion: no-preference\)/);
  assert.doesNotMatch(arcos, /(^|\n)\s*\[data-reveal\]\s*\{/);
  assert.doesNotMatch(arcos, /(^|\n)\s*\.w > span\s*\{[^}]*translateY/);
  assert.match(arcos, /html:not\(\.js\) \.svc__d/);
  assert.match(motionScript, /IntersectionObserver/);
  assert.match(motionScript, /requestAnimationFrame/);
  assert.match(motionScript, /\{ passive: true, signal \}/);
  assert.match(motionScript, /AbortController/);
  assert.doesNotMatch(motionScript, /preventDefault|["']wheel["']|["']touchmove["']|setTimeout/);
  const layout = await read("src/layouts/Layout.astro");
  assert.match(layout, /classList\.add\("js"\)/);
  assert.match(layout, /rev-all/);
  assert.match(layout, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(await read("src/components/contact-cta/contact-cta.module.css"), /@media \(prefers-reduced-motion: reduce\)/);
});

test("the sticky Marfen chapter keeps native scroll, a short track and an escape to services", () => {
  const trackRule = arcos.match(/\.stage-on \.work__track \{ height: (\d+)svh; \}/);
  assert.ok(trackRule, "sticky track height is declared");
  assert.ok(Number(trackRule[1]) >= 215 && Number(trackRule[1]) <= 230, `track ${trackRule[1]}vh`);
  assert.match(arcos, /\.stage-on \.stage \{ position: sticky;/);
  assert.match(studio, /class="cta-skip" href="#services"/);
  assert.match(motionScript, /syncStage/);
  assert.match(motionScript, /wide\.matches && !reduce\.matches/);
  assert.match(motionScript, /image\.loading = "eager"/);
});

test("responsive navigation and layouts keep narrow fallbacks and touch targets", () => {
  assert.match(arcos, /@media \(max-width: 999px\)/);
  assert.match(arcos, /@media \(max-width: 760px\)/);
  assert.match(arcos, /@media \(max-width: 480px\)/);
  assert.match(arcos, /\.menu__links a \{[^}]*min-height: 44px/);
  assert.match(arcos, /\.foot a:not\(\.brand\) \{[^}]*min-height: 44px/);
  assert.match(siteHeader, /matchMedia\("\(max-width: 760px\)"\)/);
  assert.match(arcos, /\.svc__btn \{[^}]*min-height: 96px/);
});

test("About and the editorial section remain in the existing sequence and use published articles", () => {
  assert.match(studio, /about\.paragraphs\.map/);
  assert.match(studio, /getPublishedArticles\(lang\)/);
  assert.match(studio, /recentArticles\.map/);
  assert.match(studio, /articles\.emptyTitle/);
  assert.ok(studio.indexOf('id="about"') < studio.indexOf('id="articles"'));
  assert.ok(studio.indexOf('id="articles"') < studio.indexOf('<ContactCta'));
});

test("staging is noindexed through the host header and the preview build, production stays indexable", async () => {
  const vercelConfig = await readJson("vercel.json");
  const staging = vercelConfig.headers.find(({ has }) => has?.some(({ type, value }) => type === "host" && value === "dev.mgalvan.dev"));
  assert.ok(staging, "host-scoped header rule");
  assert.equal(staging.source, "/(.*)");
  assert.deepEqual(staging.headers, [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]);
  const production = vercelConfig.headers.filter(({ has }) => !has);
  assert.deepEqual(production.map(({ source }) => source), ["/Marco-Galvan-CV-EN.pdf", "/Marco-Galvan-CV-ES.pdf", "/(.*)"]);
  assert.deepEqual(production.at(-1).headers.map(({ key }) => key), ["X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options", "Permissions-Policy"]);
  assert.ok(production.slice(0, 2).every(({ headers }) => headers.some(({ key, value }) => key === "X-Robots-Tag" && value === "noindex, nofollow, noarchive")));
  const layout = await read("src/layouts/Layout.astro");
  assert.match(layout, /process\.env\.VERCEL_ENV === "preview"/);
  assert.match(layout, /"noindex, nofollow, noarchive"/);
  assert.match(layout, /"index, follow, max-image-preview:large"/);
});

test("no page introduces excluded route families or manual API endpoints", async () => {
  const pageFiles = await listFiles("src/pages");
  for (const pageFile of pageFiles) {
    if (pageFile.startsWith("src/pages/blog/") || pageFile.startsWith("src/pages/es/blog/")) continue;
    if (["src/pages/es/servicios/software-a-medida/index.astro", "src/pages/services/custom-software-development/index.astro", "src/pages/es/servicios/automatizacion-e-integraciones/index.astro", "src/pages/services/automation-and-integrations/index.astro", "src/pages/es/servicios/desarrollo-web/index.astro", "src/pages/services/web-development/index.astro", "src/pages/es/servicios/inteligencia-artificial-aplicada/index.astro", "src/pages/services/applied-ai/index.astro"].includes(pageFile)) continue;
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
  assert.match(studio, /<ContactCta dictionary=\{d\.contact\} lang=\{lang\} \/>/);
});
