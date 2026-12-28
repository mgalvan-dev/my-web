import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("..", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const readJson = async (path) => JSON.parse(await read(path));

const dictionaries = { en: await readJson("src/dictionaries/en.json"), es: await readJson("src/dictionaries/es.json") };
const products = await read("src/data/products.ts");
const layout = await read("src/layouts/Layout.astro");
const studio = await read("src/components/studio/studio.astro");
const studioCase = await read("src/components/studio-case/studio-case.astro");

const marfenMetadata = {
  es: {
    title: products.match(/title: "(Marfen: caso[^"]+)"/)?.[1],
    description: products.match(/description:\s*"(Marfen reúne[^"]+)"/)?.[1],
  },
  en: {
    title: products.match(/title: "(Marfen case study[^"]+)"/)?.[1],
    description: products.match(/description:\s*"(A product I build[^"]+)"/)?.[1],
  },
};

test("every commercial page has a bounded title and description that carry the brand", () => {
  const pages = [
    ["home en", dictionaries.en.metadata],
    ["home es", dictionaries.es.metadata],
    ["case en", marfenMetadata.en],
    ["case es", marfenMetadata.es],
  ];
  for (const [label, { title, description }] of pages) {
    assert.ok(title && description, `${label} metadata is declared`);
    assert.ok(title.length >= 30 && title.length <= 65, `${label} title length ${title.length}`);
    assert.ok(description.length >= 110 && description.length <= 180, `${label} description length ${description.length}`);
    assert.ok(title.endsWith("| mgalvan.dev"), `${label} title ends with the brand`);
    const words = title.toLowerCase().match(/[a-záéíóúñ]{4,}/g) ?? [];
    assert.equal(new Set(words).size, words.length, `${label} title does not repeat words`);
  }
});

test("the homes describe Marco, technical writing, and products without commercial claims", () => {
  const { en, es } = dictionaries;
  assert.match(es.metadata.title, /Marco Galván — Ingeniería de software y producto/);
  assert.match(en.metadata.title, /Marco Galván — Software Engineer & Product Builder/);
  assert.match(es.metadata.description, /notas técnicas.*productos propios.*Marfen/);
  assert.match(en.metadata.description, /technical notes.*products I build.*Marfen/);
  for (const { metadata } of [en, es]) {
    assert.doesNotMatch(metadata.description, /mejor|best|n[úu]mero 1|#1|garant|guarantee|barat|cheap|studio|estudio de software/i);
  }
});

test("the page graph describes the person, the page and the case breadcrumb", () => {
  for (const snippet of [
    'page === "blog" ? "CollectionPage" : "WebPage"',
    '"@type": "BreadcrumbList"',
    '"@type": "PostalAddress"',
    'addressLocality: "Santiago del Estero"',
    'addressCountry: "AR"',
    'applicationCategory: "BusinessApplication"',
    "primaryImageOfPage",
    "isPartOf: { \"@id\": websiteId }",
  ]) {
    assert.ok(layout.includes(snippet), snippet);
  }
  assert.doesNotMatch(layout, /"@type": "(?:Service|Offer|Review|FAQPage|ProfilePage|AggregateRating)"/);
  assert.doesNotMatch(layout, /aggregateRating|ratingValue|priceRange|price:/);
  assert.doesNotMatch(layout, /Independent Software Studio|Independent Software Consulting|Estudio independiente|estudio de software independiente/i);
});

test("Open Graph and Twitter share the approved institutional and localized case images", async () => {
  const pages = {
    enHome: await read("src/pages/index.astro"),
    esHome: await read("src/pages/es/index.astro"),
    enCase: await read("src/pages/work/marfen/index.astro"),
    esCase: await read("src/pages/es/trabajos/marfen/index.astro"),
  };
  assert.match(layout, /ogImage = page === "home" \? "\/social\/og-marco-galvan-v1\.png" : "\/social\/og-software-studio-v2\.png"/);
  assert.match(pages.enCase, /ogImage="\/social\/og-marfen-en-v1\.png"/);
  assert.match(pages.esCase, /ogImage="\/social\/og-marfen-es-v1\.png"/);
  assert.match(layout, /<meta name="twitter:card" content="summary_large_image"/);
  assert.match(layout, /<meta name="twitter:image" content=\{ogImageURL\}/);
  assert.match(layout, /<meta property="og:image" content=\{ogImageURL\}/);
  assert.match(layout, /primaryImageOfPage: \{ "@type": "ImageObject", url: ogImageURL \}/);
  assert.match(pages.enHome, /dictionaries\/en\.json/);
  assert.match(pages.esHome, /dictionaries\/es\.json/);
  assert.match(dictionaries.en.metadata.ogImageAlt, /Marco Galván.*concentric arches/);
  assert.match(dictionaries.es.metadata.ogImageAlt, /Marco Galván.*arcos concéntricos/);
  for (const file of [
    "public/social/og-software-studio-v2.png",
    "public/social/og-marco-galvan-v1.png",
    "public/social/og-marfen-es-v1.png",
    "public/social/og-marfen-en-v1.png",
  ]) {
    const image = await readFile(new URL(`../${file}`, import.meta.url));
    assert.deepEqual([...image.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10], `${file} PNG signature`);
    assert.equal(image.readUInt32BE(16), 1200, `${file} width`);
    assert.equal(image.readUInt32BE(20), 630, `${file} height`);
    assert.ok(image.length <= 250 * 1024, `${file} optimized size`);
  }
});

test("indexing is only suppressed for staging builds, CV pages and PDFs", async () => {
  assert.match(layout, /process\.env\.VERCEL_ENV === "preview"/);
  assert.match(layout, /"index, follow, max-image-preview:large"/);
  const cvLayout = await read("src/layouts/CVLayout.astro");
  assert.match(cvLayout, /<meta name="robots" content="noindex, follow" \/>/);
  const config = await read("astro.config.mjs");
  assert.match(config, /route\.published && route\.indexable/);
  const vercel = await readJson("vercel.json");
  const stagingRule = vercel.headers.filter(({ has }) => has);
  assert.equal(stagingRule.length, 1);
  assert.deepEqual(stagingRule[0].has, [{ type: "host", value: "dev.mgalvan.dev" }]);
  for (const pdf of ["/Marco-Galvan-CV-EN.pdf", "/Marco-Galvan-CV-ES.pdf"]) {
    const rule = vercel.headers.find(({ source }) => source === pdf);
    assert.deepEqual(rule?.headers, [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]);
  }
});

test("robots.txt lets crawlers in, hides the Action endpoint and points to the production sitemap", async () => {
  const robots = await read("public/robots.txt");
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, /^Disallow: \/_actions\/$/m);
  assert.doesNotMatch(robots, /Disallow: \/(?:_astro|studio|work|es)?\s*$/m);
  assert.match(robots, /^Sitemap: https:\/\/mgalvan\.dev\/sitemap-index\.xml$/m);
});

test("duplicate index.html URLs redirect permanently to their canonical form", async () => {
  const { redirects } = await readJson("vercel.json");
  assert.ok(redirects.some(({ source, destination, permanent }) => source === "/index.html" && destination === "/" && permanent));
  assert.ok(redirects.some(({ source, destination, permanent }) => source === "/:path*/index.html" && destination === "/:path*/" && permanent));
});

test("internal links connect the home, published articles and the localized Marfen case", async () => {
  const siteFooter = await read("src/components/site-chrome/SiteFooter.astro");
  assert.match(studio, /href=\{caseHref\} data-analytics-event="product_click" data-analytics-placement="case_study"/);
  assert.match(dictionaries.es.home.marfen.caseLabel, /Ver caso de estudio de Marfen/);
  assert.match(dictionaries.en.home.marfen.caseLabel, /View the Marfen case study/);
  assert.match(studio, /id="articles"[\s\S]*href=\{blogPath\(lang\)\}/);
  assert.match(studio, /getPublishedArticles\(lang\)/);
  assert.match(studioCase, /href=\{`\$\{home\}#contact`\}/);
  assert.match(siteFooter, /\["projects", navigation\.products\]/);
  assert.match(siteFooter, /\["articles", navigation\.articles\]/);
});

test("commercial intent is measured with approved events and never with personal data", async () => {
  const placements = [
    [studio, "product_click", "case_study"],
    [studio, "product_click", "marfen_site"],
    [studioCase, "product_click", "marfen_site_case"],
    [await read("src/components/site-chrome/SiteHeader.astro"), "contact_cta_click", "nav"],
    [studioCase, "contact_cta_click", "case_cta"],
  ];
  for (const [source, name, placement] of placements) {
    assert.match(
      source,
      new RegExp(`data-analytics-event="${name}"[^>]*data-analytics-placement="${placement}"|data-analytics-event="${name}" data-analytics-placement="${placement}"`),
      `${name}@${placement}`,
    );
  }
  const payload = await read("src/components/analytics/analytics-payload.mjs");
  assert.doesNotMatch(payload, /\b(?:FormData|getElementById|querySelector)\b|\.value\b|\bmessage\b|\bphone\b/);
  assert.match(payload, /SAFE_VALUE = \/\^\[a-z\]\[a-z_\]\{0,39\}\$\//);
  const contact = await read("src/components/contact-cta/contact-cta.astro");
  assert.doesNotMatch(contact, /\btrack\s*\(|@vercel\/analytics|gtag|fbq|_ga/);
});

test("no hidden text or cloaked keyword blocks exist in the public components", () => {
  for (const source of [studio, studioCase]) {
    assert.doesNotMatch(source, /font-size:\s*0\b|text-indent:\s*-\d{3,}|visibility:\s*hidden|clip:\s*rect\(0/);
    assert.doesNotMatch(source, /<(?:div|span|p)[^>]*\bhidden\b[^>]*>[^<]*(?:software a medida|desarrollo web|custom software)/i);
  }
});
