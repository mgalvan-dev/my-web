import { readFile, readdir, stat } from "node:fs/promises";
import { join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { routes, getAlternates } from "../src/data/routes.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SITE_ORIGIN = "https://mgalvan.dev";
const OG_IMAGES = {
  personal: `${SITE_ORIGIN}/social/og-marco-galvan-v1.png`,
  institutional: `${SITE_ORIGIN}/social/og-software-studio-v2.png`,
  marfenEs: `${SITE_ORIGIN}/social/og-marfen-es-v1.png`,
  marfenEn: `${SITE_ORIGIN}/social/og-marfen-en-v1.png`,
};
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const HOME_PAGES = {
  "/": {
    file: "index.html",
    lang: "en",
    title: "Marco Galván — Software Engineer & Product Builder | mgalvan.dev",
    description: "I’m Marco Galván. I share my experience in software engineering and architecture, technical notes, and products I build, including Marfen.",
    ogImage: OG_IMAGES.personal,
    ogImageAlt: "Marco Galván, Software Engineer & Product Builder, on a green background with concentric arches",
    canonical: `${SITE_ORIGIN}/`,
    alternates: {
      en: `${SITE_ORIGIN}/`,
      es: `${SITE_ORIGIN}/es/`,
      "x-default": `${SITE_ORIGIN}/`,
    },
  },
  "/es/": {
    file: "es/index.html",
    lang: "es",
    title: "Marco Galván — Ingeniería de software y producto | mgalvan.dev",
    description: "Soy Marco Galván. Comparto mi experiencia en ingeniería y arquitectura de software, notas técnicas y productos propios como Marfen.",
    ogImage: OG_IMAGES.personal,
    ogImageAlt: "Marco Galván, Software Engineer & Product Builder, sobre fondo verde con arcos concéntricos",
    canonical: `${SITE_ORIGIN}/es/`,
    alternates: {
      en: `${SITE_ORIGIN}/`,
      es: `${SITE_ORIGIN}/es/`,
      "x-default": `${SITE_ORIGIN}/`,
    },
  },
};

const BLOG_PAGES = {
  "/blog/": {
    file: "blog/index.html",
    lang: "en",
    title: "Technical articles | mgalvan.dev",
    description: "Notes on software engineering, product building, applied AI, and professional growth.",
    ogImage: OG_IMAGES.personal,
    ogImageAlt: "Marco Galván technical articles",
    canonical: `${SITE_ORIGIN}/blog/`,
    alternates: { en: `${SITE_ORIGIN}/blog/`, es: `${SITE_ORIGIN}/es/blog/`, "x-default": `${SITE_ORIGIN}/blog/` },
  },
  "/es/blog/": {
    file: "es/blog/index.html",
    lang: "es",
    title: "Artículos técnicos | mgalvan.dev",
    description: "Notas sobre ingeniería de software, construcción de productos, IA aplicada y carrera profesional.",
    ogImage: OG_IMAGES.personal,
    ogImageAlt: "Artículos técnicos de Marco Galván",
    canonical: `${SITE_ORIGIN}/es/blog/`,
    alternates: { en: `${SITE_ORIGIN}/blog/`, es: `${SITE_ORIGIN}/es/blog/`, "x-default": `${SITE_ORIGIN}/blog/` },
  },
};

const CASE_PAGES = {
  "/work/marfen/": {
    file: "work/marfen/index.html",
    lang: "en",
    title: "Marfen case study: retail management software | mgalvan.dev",
    description:
      "Marfen brings sales, inventory, cash management and reporting together for retail businesses. A case study of product decisions and documented architecture.",
    ogImage: OG_IMAGES.marfenEn,
    ogImageAlt: "Marfen retail management case study with a real product interface",
    canonical: `${SITE_ORIGIN}/work/marfen/`,
    alternates: {
      en: `${SITE_ORIGIN}/work/marfen/`,
      es: `${SITE_ORIGIN}/es/trabajos/marfen/`,
      "x-default": `${SITE_ORIGIN}/work/marfen/`,
    },
  },
  "/es/trabajos/marfen/": {
    file: "es/trabajos/marfen/index.html",
    lang: "es",
    title: "Marfen: caso de estudio de software para comercios | mgalvan.dev",
    description:
      "Marfen reúne ventas, stock, caja y reportes para comercios. Un caso de estudio de producto propio, decisiones de producto y arquitectura documentada.",
    ogImage: OG_IMAGES.marfenEs,
    ogImageAlt: "Marfen, caso de estudio de gestión para comercios con una interfaz real del producto",
    canonical: `${SITE_ORIGIN}/es/trabajos/marfen/`,
    alternates: {
      en: `${SITE_ORIGIN}/work/marfen/`,
      es: `${SITE_ORIGIN}/es/trabajos/marfen/`,
      "x-default": `${SITE_ORIGIN}/work/marfen/`,
    },
  },
};

const SERVICE_PAGES = {
  "/services/web-development/": {
    file: "services/web-development/index.html",
    lang: "en",
    title: "Professional Web Development for Businesses | mgalvan.dev",
    description: "We design and build websites, landing pages and digital experiences that help businesses strengthen their online presence and create new opportunities.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Software Studio, Puente mark and concentric arches",
  },
  "/es/servicios/desarrollo-web/": {
    file: "es/servicios/desarrollo-web/index.html",
    lang: "es",
    title: "Desarrollo web profesional para empresas | mgalvan.dev",
    description: "Diseñamos y desarrollamos sitios web, landing pages y experiencias digitales para empresas que buscan mejorar su presencia online y generar oportunidades de negocio.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Estudio de software, isotipo Puente y arcos concéntricos",
  },
  "/services/automation-and-integrations/": {
    file: "services/automation-and-integrations/index.html",
    lang: "en",
    title: "Business Process Automation & Systems Integration | mgalvan.dev",
    description: "We automate business processes and integrate systems and APIs to reduce manual work and connect the tools your business relies on.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Software Studio, Puente mark and concentric arches",
  },
  "/es/servicios/automatizacion-e-integraciones/": {
    file: "es/servicios/automatizacion-e-integraciones/index.html",
    lang: "es",
    title: "Automatización de procesos e integraciones de sistemas | mgalvan.dev",
    description: "Automatizamos procesos empresariales e integramos sistemas y APIs para reducir tareas manuales y conectar las herramientas que utiliza tu negocio.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Estudio de software, isotipo Puente y arcos concéntricos",
  },
  "/services/applied-ai/": {
    file: "services/applied-ai/index.html",
    lang: "en",
    title: "Applied AI Development & Integration Services | mgalvan.dev",
    description: "We build AI agents, assistants and integrations that transform information and improve business processes, digital products and software systems.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Software Studio, Puente mark and concentric arches",
  },
  "/es/servicios/inteligencia-artificial-aplicada/": {
    file: "es/servicios/inteligencia-artificial-aplicada/index.html",
    lang: "es",
    title: "Inteligencia Artificial Aplicada para Empresas | mgalvan.dev",
    description: "Desarrollamos agentes, asistentes e integraciones de inteligencia artificial para transformar información y mejorar procesos, productos y sistemas empresariales.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Estudio de software, isotipo Puente y arcos concéntricos",
  },
  "/services/custom-software-development/": {
    file: "services/custom-software-development/index.html",
    lang: "en",
    title: "Custom Software Development for Businesses | mgalvan.dev",
    description: "We design and build custom software, internal tools, and web and mobile applications that help businesses simplify operations and support sustainable growth.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Software Studio, Puente mark and concentric arches",
  },
  "/es/servicios/software-a-medida/": {
    file: "es/servicios/software-a-medida/index.html",
    lang: "es",
    title: "Desarrollo de software a medida para empresas | mgalvan.dev",
    description: "Diseñamos y desarrollamos software a medida, sistemas de gestión y aplicaciones web y móviles para empresas que necesitan simplificar sus operaciones y crecer.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Estudio de software, isotipo Puente y arcos concéntricos",
  },
};

const PARTNERSHIP_PAGES = {
  "/partnerships/": {
    file: "partnerships/index.html",
    lang: "en",
    title: "Software Development Partner for Agencies | mgalvan.dev",
    description: "We partner with agencies, design studios and consultancies to deliver websites, mobile apps, custom software and integrations through project-based collaboration.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Software Studio, Puente mark and concentric arches",
  },
  "/es/colaboraciones/": {
    file: "es/colaboraciones/index.html",
    lang: "es",
    title: "Socio tecnológico para agencias y estudios | mgalvan.dev",
    description: "Colaboramos con agencias, estudios de diseño y consultoras aportando desarrollo web y móvil, ingeniería de software e integraciones para proyectos digitales.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Estudio de software, isotipo Puente y arcos concéntricos",
  },
};

const CV_PAGES = {
  "/cv/en/": {
    file: "cv/en/index.html",
    lang: "en",
    ogType: "profile",
    title: "Marco Antonio Galván Fernandez — Software Developer",
    description:
      "Software Developer with nearly five years of experience building web, mobile and SaaS products for startups, agencies and businesses. Experienced across product engineering, software architecture and the full development lifecycle, delivering software that solves real business problems.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Software Studio",
    canonical: `${SITE_ORIGIN}/cv/en/`,
    alternates: {
      en: `${SITE_ORIGIN}/cv/en/`,
      es: `${SITE_ORIGIN}/cv/es/`,
      "x-default": `${SITE_ORIGIN}/cv/en/`,
    },
  },
  "/cv/es/": {
    file: "cv/es/index.html",
    lang: "es",
    ogType: "profile",
    title: "Marco Galván — CV de Desarrollador de Software",
    description:
      "CV en español de Marco Galván, Desarrollador de Software con experiencia construyendo productos web, móviles, SaaS y soluciones con inteligencia artificial.",
    ogImage: OG_IMAGES.institutional,
    ogImageAlt: "mgalvan.dev — Estudio de software",
    canonical: `${SITE_ORIGIN}/cv/es/`,
    alternates: {
      en: `${SITE_ORIGIN}/cv/en/`,
      es: `${SITE_ORIGIN}/cv/es/`,
      "x-default": `${SITE_ORIGIN}/cv/en/`,
    },
  },
};

for (const entry of routes.filter((route) => route.published)) {
  const pages = entry.type === "home" ? HOME_PAGES : entry.type === "blog" ? BLOG_PAGES : entry.type === "case" ? CASE_PAGES : entry.type === "service" ? SERVICE_PAGES : entry.type === "partnership" ? PARTNERSHIP_PAGES : entry.type === "cv" ? CV_PAGES : null;
  if (!pages) continue;
  const page = pages[entry.path];
  if (!page) continue;
  page.canonical = new URL(entry.path, SITE_ORIGIN).href;
  page.alternates = Object.fromEntries(getAlternates(entry).map(({ lang, href }) => [lang, new URL(href, SITE_ORIGIN).href]));
}

const REQUIRED_ROUTES = new Set([
  ...routes.filter((route) => route.published).map((route) => route.path),
]);
const failures = [];

function check(condition, message) {
  if (!condition) failures.push(message);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function decodeHtml(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function getTags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(
    (match) => match[0],
  );
}

function getAttribute(tag, name) {
  const match = tag.match(
    new RegExp(`\\b${escapeRegExp(name)}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "i"),
  );
  return match ? decodeHtml(match[1] ?? match[2]) : undefined;
}

function getMeta(html, attribute, value) {
  const tag = getTags(html, "meta").find(
    (candidate) => getAttribute(candidate, attribute) === value,
  );
  return tag ? getAttribute(tag, "content") : undefined;
}

function getTitle(html) {
  const match = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeHtml(match[1].trim()) : undefined;
}

function getHtmlLanguage(html) {
  const htmlTag = getTags(html, "html")[0];
  return htmlTag ? getAttribute(htmlTag, "lang") : undefined;
}

function getAlternateLinks(html) {
  const alternates = new Map();
  for (const tag of getTags(html, "link")) {
    const rel = (getAttribute(tag, "rel") ?? "").split(/\s+/);
    if (!rel.includes("alternate")) continue;
    const lang = getAttribute(tag, "hreflang");
    const href = getAttribute(tag, "href");
    if (lang && href) alternates.set(lang, href);
  }
  return alternates;
}

function htmlRoute(relativePath) {
  const normalized = relativePath.split(sep).join("/");
  if (normalized === "index.html") return "/";
  if (normalized.endsWith("/index.html")) {
    return `/${normalized.slice(0, -"index.html".length)}`;
  }
  return `/${normalized}`;
}

async function isDirectory(path) {
  try {
    return (await stat(path)).isDirectory();
  } catch {
    return false;
  }
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

async function readText(path, label) {
  try {
    return await readFile(path, "utf8");
  } catch (error) {
    check(false, `${label}: unable to read ${relative(ROOT, path)} (${error.code ?? error.message})`);
    return null;
  }
}

async function listFiles(directory) {
  const files = [];
  if (!(await isDirectory(directory))) return files;

  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await listFiles(path)));
    } else if (entry.isFile()) {
      files.push(path);
    }
  }
  return files;
}

async function hasRequiredPages(staticRoot) {
  const pages = [...Object.values(HOME_PAGES), ...Object.values(BLOG_PAGES), ...Object.values(CASE_PAGES), ...Object.values(SERVICE_PAGES), ...Object.values(PARTNERSHIP_PAGES), ...Object.values(CV_PAGES)];
  for (const page of pages) {
    if (!(await isFile(join(staticRoot, page.file)))) return false;
  }
  return true;
}

async function verifyPage(staticRoot, route, page, { indexable = false, structured = false } = {}) {
  const path = join(staticRoot, page.file);
  const html = await readText(path, `${route} artifact`);
  if (html === null) return;

  check(html.trim().length > 0, `${route}: static HTML artifact is empty`);
  check(getHtmlLanguage(html) === page.lang, `${route}: incorrect html lang`);
  check(getTitle(html) === page.title, `${route}: title does not match the approved metadata`);
  check(
    getMeta(html, "name", "description") === page.description,
    `${route}: description does not match the approved metadata`,
  );
  check(getMeta(html, "name", "author") === "Marco Galván", `${route}: author is missing`);
  check(
    getMeta(html, "property", "og:title") === page.title,
    `${route}: og:title does not match the page title`,
  );
  check(
    getMeta(html, "property", "og:description") === page.description,
    `${route}: og:description does not match the page description`,
  );
  check(getMeta(html, "property", "og:type") === (page.ogType ?? "website"), `${route}: og:type is incorrect`);
  check(getMeta(html, "property", "og:url") === page.canonical, `${route}: og:url is incorrect`);
  failures.push(...socialMetadataFailures(html, route, page));
  check(getMeta(html, "name", "twitter:title") === page.title, `${route}: twitter:title is incorrect`);
  check(
    getMeta(html, "name", "twitter:description") === page.description,
    `${route}: twitter:description is incorrect`,
  );

  const canonicalTag = getTags(html, "link").find(
    (tag) => getAttribute(tag, "rel") === "canonical",
  );
  check(
    canonicalTag && getAttribute(canonicalTag, "href") === page.canonical,
    `${route}: canonical is missing or incorrect`,
  );

  const alternates = getAlternateLinks(html);
  check(
    alternates.size === Object.keys(page.alternates).length,
    `${route}: expected exactly en/es/x-default hreflang links`,
  );
  for (const [lang, href] of Object.entries(page.alternates)) {
    check(alternates.get(lang) === href, `${route}: hreflang ${lang} is missing or incorrect`);
  }

  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  check(h1Count === 1, `${route}: expected exactly one H1, found ${h1Count}`);
  check(
    !/server:defer|<astro-island\b|<astro-server-island\b/i.test(html),
    `${route}: server island marker found in static HTML`,
  );
  check(
    !/\/api\/contact\b/i.test(html),
    `${route}: manual /api/contact reference found in static HTML`,
  );

  if (!indexable) {
    check(
      getMeta(html, "name", "robots")?.startsWith("noindex") === true,
      `${route}: noindex robots metadata is missing`,
    );
    return;
  }

  check(
    getMeta(html, "property", "og:image:alt") === page.ogImageAlt,
    `${route}: localized og:image:alt is incorrect`,
  );
  check(
    getMeta(html, "name", "twitter:image:alt") === page.ogImageAlt,
    `${route}: localized twitter:image:alt is incorrect`,
  );
  check(
    getMeta(html, "name", "robots")?.startsWith("index, follow") === true,
    `${route}: indexable robots metadata is missing`,
  );
  check(getMeta(html, "property", "og:locale") === (page.lang === "en" ? "en_US" : "es_AR"), `${route}: og:locale is incorrect`);
  check(
    getMeta(html, "property", "og:locale:alternate") === (page.lang === "en" ? "es_AR" : "en_US"),
    `${route}: alternate Open Graph locale is missing`,
  );

  if (!structured) return;

  const jsonLdScripts = [
    ...html.matchAll(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  check(jsonLdScripts.length === 1, `${route}: expected one JSON-LD graph`);
  if (jsonLdScripts.length !== 1) return;

  let structuredData;
  try {
    structuredData = JSON.parse(jsonLdScripts[0][1].trim());
  } catch (error) {
    check(false, `${route}: JSON-LD is not valid JSON (${error.message})`);
    return;
  }

  const graph = Array.isArray(structuredData?.["@graph"]) ? structuredData["@graph"] : [];
  const findType = (type) => graph.find((node) => node?.["@type"] === type);
  const personId = `${SITE_ORIGIN}/#person`;
  const marfenId = "https://marfen.com.ar/#software";
  const website = findType("WebSite");
  const person = findType("Person");
  const application = findType("SoftwareApplication");

  check(structuredData?.["@type"] !== "ProfilePage", `${route}: JSON-LD must not be a ProfilePage`);
  check(!findType("Organization"), `${route}: an Organization must not represent the personal brand`);
  check(website?.["@id"] === `${SITE_ORIGIN}/#website` && website.name === "mgalvan.dev", `${route}: WebSite identity is incorrect`);
  check(
    person?.["@id"] === personId && person.name === "Marco Galván" && person.jobTitle === "Software Engineer & Product Builder",
    `${route}: Person identity is incorrect`,
  );
  check(person?.image === `${SITE_ORIGIN}/studio/founder-800.webp`, `${route}: Person portrait is incorrect`);
  check(website?.publisher?.["@id"] === personId, `${route}: WebSite publisher must reference Marco`);
  check(
    application?.["@id"] === marfenId && application?.name === "Marfen" && application?.creator?.["@id"] === personId,
    `${route}: Marfen must identify Marco as creator`,
  );
  check(person?.worksFor === undefined, `${route}: JSON-LD must not declare an employer`);

  const webPage = findType("WebPage");
  const breadcrumb = findType("BreadcrumbList");
  const isCase = route.includes("marfen");
  check(webPage?.url === page.canonical, `${route}: WebPage url must match the canonical URL`);
  check(webPage?.["@id"] === `${page.canonical}#webpage`, `${route}: WebPage @id is incorrect`);
  check(webPage?.inLanguage === page.lang, `${route}: WebPage inLanguage is incorrect`);
  check(
    webPage?.primaryImageOfPage?.url === page.ogImage,
    `${route}: WebPage primary image must match the route social image`,
  );
  check(webPage?.isPartOf?.["@id"] === `${SITE_ORIGIN}/#website`, `${route}: WebPage must belong to the WebSite`);
  check(webPage?.name === page.title && webPage?.description === page.description, `${route}: WebPage name and description must mirror the metadata`);
  check(person?.address?.addressLocality === "Santiago del Estero" && person?.address?.addressCountry === "AR", `${route}: Person address is incorrect`);
  check(!/Dam Squad/i.test(JSON.stringify(structuredData)), `${route}: employer relationship must not appear in the graph`);
  if (Object.hasOwn(HOME_PAGES, route)) {
    check(webPage?.about?.["@id"] === personId && webPage?.mainEntity?.["@id"] === personId, `${route}: home must be about Marco`);
    check(webPage?.mentions?.["@id"] === marfenId, `${route}: home must link Marfen semantically`);
  }
  check(application?.applicationCategory === "BusinessApplication", `${route}: SoftwareApplication category is missing`);
  if (isCase) {
    check(webPage?.about?.["@id"] === marfenId && webPage?.author?.["@id"] === personId, `${route}: Marfen case subject or author is incorrect`);
    check(breadcrumb?.itemListElement?.length === 2, `${route}: BreadcrumbList must have two items`);
    check(breadcrumb?.itemListElement?.[1]?.item === page.canonical, `${route}: breadcrumb must end on the canonical URL`);
    check(webPage?.breadcrumb?.["@id"] === breadcrumb?.["@id"], `${route}: WebPage must reference its breadcrumb`);
  } else {
    check(breadcrumb === undefined, `${route}: the home must not declare a breadcrumb`);
  }

  const jsonLdTypes = new Set();
  const visit = (value) => {
    if (!value || typeof value !== "object") return;
    const types = Array.isArray(value["@type"])
      ? value["@type"]
      : [value["@type"]];
    for (const type of types) {
      if (typeof type === "string") jsonLdTypes.add(type);
    }
    for (const child of Object.values(value)) visit(child);
  };
  visit(structuredData);
  for (const forbiddenType of ["Service", "Offer", "Review", "FAQPage", "ProfilePage"]) {
    check(!jsonLdTypes.has(forbiddenType), `${route}: out-of-scope ${forbiddenType} JSON-LD found`);
  }
}

async function verifySocialImage(staticRoot) {
  const images = [
    "social/og-software-studio-v2.png",
    "social/og-marco-galvan-v1.png",
    "social/og-marfen-es-v1.png",
    "social/og-marfen-en-v1.png",
  ];
  for (const imagePath of images) {
    try {
      const image = await readFile(join(staticRoot, imagePath));
      failures.push(...socialImageFailures(image, join(relative(ROOT, staticRoot), imagePath)));
    } catch (error) {
      check(false, `${relative(ROOT, staticRoot)}: unable to read ${imagePath} (${error.code ?? error.message})`);
    }
  }
  check(images.length === 4, "exactly four versioned social images must be verified");
}

async function discoverBlogArticleRoutes(staticRoot) {
  const files = await listFiles(staticRoot);
  return files.filter((path) => {
    if (!path.endsWith(".html")) return false;
    const route = routeFromStaticHtml(staticRoot, path);
    return /^\/(?:es\/)?blog\/[^/]+\/$/.test(route);
  }).map((path) => ({ path: routeFromStaticHtml(staticRoot, path), file: path }));
}

async function verifyBlogArtifacts(staticRoot) {
  for (const [route, page] of Object.entries(BLOG_PAGES)) {
    await verifyPage(staticRoot, route, page, { indexable: true });
    const html = await readText(join(staticRoot, page.file), `${route} blog collection metadata`);
    if (html === null) continue;
    check(getAlternateLinks(html).has("x-default"), `${route}: blog index x-default is missing`);
    check(/type="application\/rss\+xml"/.test(html), `${route}: RSS discovery link is missing`);
    const graphScript = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
    let graph;
    try { graph = JSON.parse(graphScript?.[1] ?? "{}"); } catch { graph = {}; }
    check(graph?.["@graph"]?.some((item) => item?.["@type"] === "CollectionPage"), `${route}: CollectionPage JSON-LD is missing`);
  }

  const articles = await discoverBlogArticleRoutes(staticRoot);
  check(!articles.some(({ path }) => path.includes("editorial-schema-fixture")), `${relative(ROOT, staticRoot)}: draft fixture became a public route`);
  const articleByPath = new Map(articles.map((article) => [article.path, article]));
  for (const { path: route, file } of articles) {
    const html = await readText(file, `${route} article artifact`);
    if (html === null) continue;
    const lang = route.startsWith("/es/") ? "es" : "en";
    const canonical = new URL(route, SITE_ORIGIN).href;
    check(getHtmlLanguage(html) === lang, `${route}: incorrect article language`);
    check(getTitle(html) !== undefined && getMeta(html, "name", "description") !== undefined, `${route}: article metadata is missing`);
    check(getMeta(html, "name", "robots")?.startsWith("index, follow") === true, `${route}: article robots metadata is missing`);
    check(getMeta(html, "property", "og:type") === "article", `${route}: article Open Graph type is incorrect`);
    check(getMeta(html, "property", "article:published_time") !== undefined, `${route}: published time is missing`);
    check(getTags(html, "link").some((tag) => getAttribute(tag, "rel") === "canonical" && getAttribute(tag, "href") === canonical), `${route}: article canonical is incorrect`);
    const graphScript = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
    let graph;
    try { graph = JSON.parse(graphScript?.[1] ?? "{}"); } catch { graph = {}; }
    const posting = graph?.["@graph"]?.find((item) => item?.["@type"] === "BlogPosting");
    check(posting?.mainEntityOfPage?.["@id"] === `${canonical}#webpage`, `${route}: BlogPosting JSON-LD is missing or has the wrong canonical`);
    for (const alternate of getAlternateLinks(html).values()) {
      const url = new URL(alternate);
      if (url.origin !== SITE_ORIGIN || url.pathname === route) continue;
      check(articleByPath.has(url.pathname), `${route}: hreflang points to a missing article ${url.pathname}`);
    }
  }

  for (const [locale, path] of [["en", "blog/rss.xml"], ["es", "es/blog/rss.xml"]]) {
    const feed = await readText(join(staticRoot, path), `${path} RSS feed`);
    if (feed === null) continue;
    check(feed.includes(`<language>${locale === "es" ? "es-AR" : "en"}</language>`), `${path}: incorrect RSS language`);
    check(!feed.includes("editorial-schema-fixture"), `${path}: RSS feed contains a draft`);
    const count = (feed.match(/<item>/g) ?? []).length;
    const expected = articles.filter((article) => (article.path.startsWith("/es/") ? "es" : "en") === locale).length;
    check(count === expected, `${path}: RSS entries do not match published static articles`);
    for (const article of articles.filter((entry) => (entry.path.startsWith("/es/") ? "es" : "en") === locale)) {
      check(feed.includes(new URL(article.path, SITE_ORIGIN).href), `${path}: RSS feed is missing ${article.path}`);
    }
  }
}

export function inventoryFailures(pages, inventory) {
  const errors = [];
  const published = inventory.filter((route) => route.published);
  const paths = new Set();
  const identities = new Set();
  const titles = new Set();
  const descriptions = new Set();
  for (const route of published) {
    const identity = `${route.id}:${route.lang}`;
    if (paths.has(route.path) || identities.has(identity)) errors.push(`${route.path}: duplicate route or translation`);
    paths.add(route.path);
    identities.add(identity);
    const html = pages[route.path];
    if (!html) {
      errors.push(`${route.path}: missing published HTML`);
      continue;
    }
    const title = getTitle(html);
    const description = getMeta(html, "name", "description");
    if (!title || !description) errors.push(`${route.path}: missing title or description`);
    if (route.indexable && title && titles.has(title)) errors.push(`${route.path}: duplicate title`);
    if (route.indexable && description && descriptions.has(description)) errors.push(`${route.path}: duplicate description`);
    if (route.indexable) {
      titles.add(title);
      descriptions.add(description);
    }
    if (getHtmlLanguage(html) !== route.lang) errors.push(`${route.path}: incorrect language`);
    const canonical = getTags(html, "link").filter((tag) => getAttribute(tag, "rel") === "canonical");
    if (canonical.length !== 1 || getAttribute(canonical[0], "href") !== new URL(route.path, SITE_ORIGIN).href) errors.push(`${route.path}: invalid canonical`);
    const robots = getMeta(html, "name", "robots") ?? "";
    if (route.indexable ? !/(?:^|,)\s*index\b/i.test(robots) || /(?:^|,)\s*noindex\b/i.test(robots) : !/(?:^|,)\s*noindex\b/i.test(robots)) errors.push(`${route.path}: incorrect robots`);
    const expected = getAlternates(route, inventory);
    const actual = getAlternateLinks(html);
    const alternateTags = getTags(html, "link").filter((tag) => getAttribute(tag, "hreflang"));
    if (alternateTags.length !== expected.length || actual.size !== expected.length || expected.some(({ lang, href }) => actual.get(lang) !== new URL(href, SITE_ORIGIN).href)) errors.push(`${route.path}: incorrect alternates`);
    for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
      try { JSON.parse(match[1]); } catch { errors.push(`${route.path}: invalid JSON-LD`); }
    }
  }
  for (const route of published) {
    const html = pages[route.path];
    if (!html) continue;
    for (const tag of getTags(html, "a")) {
      const href = getAttribute(tag, "href");
      if (!href || /^(?:mailto:|tel:|javascript:)/i.test(href)) continue;
      let url;
      try { url = new URL(href, new URL(route.path, SITE_ORIGIN)); } catch { errors.push(`${route.path}: invalid link ${href}`); continue; }
      if (url.origin !== SITE_ORIGIN) continue;
      const target = pages[url.pathname];
      if (!target) {
        if (url.pathname.endsWith(".pdf")) continue;
        errors.push(`${route.path}: missing internal page ${url.pathname}`);
      } else if (url.hash) {
        let fragment;
        try { fragment = decodeURIComponent(url.hash.slice(1)); } catch { errors.push(`${route.path}: invalid fragment ${url.hash}`); continue; }
        const ids = getTags(target, "[a-z][a-z0-9-]*").map((item) => getAttribute(item, "id"));
        if (!ids.includes(fragment)) errors.push(`${route.path}: missing fragment ${url.pathname}#${fragment}`);
      }
    }
  }
  return errors;
}

export function socialMetadataFailures(html, route, page) {
  const expected = [
    ["property", "og:image", page.ogImage, "og:image is incorrect"],
    ["property", "og:image:width", "1200", "og:image:width must be 1200"],
    ["property", "og:image:height", "630", "og:image:height must be 630"],
    ["name", "twitter:card", "summary_large_image", "Twitter card is missing or incorrect"],
    ["name", "twitter:image", page.ogImage, "twitter:image is incorrect"],
  ];
  return expected
    .filter(([attribute, name, value]) => getMeta(html, attribute, name) !== value)
    .map(([, , , message]) => `${route}: ${message}`);
}

export function socialImageFailures(image, label) {
  const result = [];
  if (!image.subarray(0, 8).equals(PNG_SIGNATURE)) {
    result.push(`${label}: social image is not a PNG`);
  }
  if (image.length < 24 || image.readUInt32BE(16) !== 1200) {
    result.push(`${label}: social image width is not 1200`);
  }
  if (image.length < 24 || image.readUInt32BE(20) !== 630) {
    result.push(`${label}: social image height is not 630`);
  }
  if (image.length > 250 * 1024) result.push(`${label}: social image exceeds 250 KB`);
  return result;
}

async function verifySitemapAndRobots(staticRoot) {
  const sitemapIndexPath = join(staticRoot, "sitemap-index.xml");
  const sitemapIndex = await readText(sitemapIndexPath, `${relative(ROOT, staticRoot)} sitemap index`);
  if (sitemapIndex === null) return;

  const sitemapLocations = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => match[1]);
  check(sitemapLocations.length > 0, `${relative(ROOT, staticRoot)}: sitemap index has no targets`);
  const sitemapUrls = [];
  for (const location of sitemapLocations) {
    let url;
    try {
      url = new URL(location);
    } catch {
      check(false, `${relative(ROOT, staticRoot)}: sitemap target is not a URL`);
      continue;
    }
    check(url.origin === SITE_ORIGIN, `${relative(ROOT, staticRoot)}: sitemap target has an unexpected origin`);
    const targetPath = join(staticRoot, url.pathname.replace(/^\/+/, ""));
    const target = await readText(targetPath, `${relative(ROOT, staticRoot)} sitemap target`);
    if (target === null) continue;
    for (const match of target.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/gi)) {
      sitemapUrls.push(match[1]);
      const route = routes.find((entry) => new URL(entry.path, SITE_ORIGIN).href === match[1] && entry.published && entry.indexable);
      if (route) {
        const tags = getTags(match[2], "xhtml:link");
        const expected = getAlternates(route);
        check(tags.length === expected.length && expected.every(({ lang, href }) => tags.some((tag) => getAttribute(tag, "hreflang") === lang && getAttribute(tag, "href") === new URL(href, SITE_ORIGIN).href)), `${route.path}: sitemap alternates mismatch`);
      }
    }
  }

  const blogArticles = await discoverBlogArticleRoutes(staticRoot);
  const requiredSitemapUrls = [
    ...routes.filter((route) => route.published && route.indexable).map((route) => new URL(route.path, SITE_ORIGIN).href),
    ...blogArticles.map(({ path }) => new URL(path, SITE_ORIGIN).href),
  ];
  for (const url of requiredSitemapUrls) {
    check(sitemapUrls.includes(url), `${relative(ROOT, staticRoot)}: sitemap is missing ${url}`);
  }
  for (const url of sitemapUrls) {
    check(!/\/cv\//.test(url), `${relative(ROOT, staticRoot)}: sitemap must exclude ${url}`);
  }
  const allowedSitemapRoutes = new Set(requiredSitemapUrls.map((url) => new URL(url).pathname));
  for (const location of sitemapUrls) {
    let pathname;
    let url;
    try {
      url = new URL(location);
      check(url.origin === SITE_ORIGIN, "sitemap URL has an unexpected origin");
      pathname = url.pathname;
    } catch {
      check(false, `${relative(ROOT, staticRoot)}: sitemap contains an invalid URL`);
      continue;
    }
    check(allowedSitemapRoutes.has(pathname), `${relative(ROOT, staticRoot)}: sitemap contains an unapproved route ${pathname}`);
  }
  check(new Set(sitemapUrls).size === sitemapUrls.length, `${relative(ROOT, staticRoot)}: duplicate sitemap URL`);

  const robots = await readText(join(staticRoot, "robots.txt"), `${relative(ROOT, staticRoot)} robots.txt`);
  if (robots !== null) {
    check(
      /(?:^|\n)Sitemap:\s*https:\/\/mgalvan\.dev\/sitemap-index\.xml\s*(?:$|\n)/i.test(robots),
      `${relative(ROOT, staticRoot)}: robots.txt does not point to the sitemap index`,
    );
  }
}

function routeFromStaticHtml(staticRoot, path) {
  return htmlRoute(relative(staticRoot, path));
}

async function verifyStaticRouteBoundary(staticRoots) {
  for (const staticRoot of staticRoots) {
    const blogArticles = new Set((await discoverBlogArticleRoutes(staticRoot)).map(({ path }) => path));
    for (const path of await listFiles(staticRoot)) {
      if (!path.endsWith(".html")) continue;
      const route = routeFromStaticHtml(staticRoot, path);
      check(REQUIRED_ROUTES.has(route) || blogArticles.has(route), `${relative(ROOT, staticRoot)}: out-of-scope HTML route ${route}`);
    }
  }
}

async function verifySourceRenderingBoundary() {
  const configSource = await readText(join(ROOT, "astro.config.mjs"), "Astro config");
  if (configSource !== null) {
    check(/\boutput\s*:\s*["']static["']/.test(configSource), "Astro config must keep output: static");
    check(/\badapter\s*:\s*vercel\(\)/.test(configSource), "Astro config must keep the Vercel adapter");
    check(!/output\s*:\s*["']server["']/.test(configSource), "Astro config must not switch to output: server");
  }

  const sourceFiles = await listFiles(join(ROOT, "src"));
  for (const path of sourceFiles) {
    if (!/\.(?:astro|ts|mjs|js|json)$/.test(path)) continue;
    const source = await readText(path, "source runtime boundary");
    if (source === null) continue;
    const label = relative(ROOT, path);
    check(
      !/independent software studio|independent software consulting|estudio independiente|estudio de software independiente/i.test(source),
      `${label}: outdated independent-studio identity remains in public source`,
    );
    check(
      !/server:defer|<ServerIsland\b|<astro-server-island\b/i.test(source),
      `${label}: Server Island marker found in source`,
    );
    check(
      !/\/api\/contact\b/i.test(source),
      `${label}: manual /api/contact reference found in source`,
    );
  }

  const pageFiles = await listFiles(join(ROOT, "src", "pages"));
  for (const path of pageFiles) {
    if (!/\.(?:astro|ts|mjs|js)$/.test(path)) continue;
    const source = await readText(path, "page prerender boundary");
    if (source === null) continue;
    check(
      !/\bprerender\s*(?:=|:)\s*false\b/.test(source),
      `${relative(ROOT, path)}: page opts out of prerendering`,
    );
  }
}

async function verifyAdapterBoundary(staticRoots) {
  const outputRoot = join(ROOT, ".vercel", "output");
  const configPath = join(outputRoot, "config.json");
  const configText = await readText(configPath, "Vercel adapter manifest");
  if (configText === null) return;

  let config;
  try {
    config = JSON.parse(configText);
  } catch (error) {
    check(false, `Vercel adapter manifest is not valid JSON (${error.message})`);
    return;
  }

  const routes = Array.isArray(config.routes) ? config.routes : [];
  const filesystemIndex = routes.findIndex((route) => route?.handle === "filesystem");
  check(filesystemIndex >= 0, "Vercel adapter manifest has no filesystem handler");

  const actionRoute = routes.find(
    (route) => typeof route?.src === "string" && /_actions/.test(route.src) && route.dest === "_render",
  );
  check(actionRoute !== undefined, "Vercel adapter manifest has no internal Astro Actions route");

  const enRedirect = routes.find(
    (route) =>
      route?.src === "^/en$" &&
      route.status === 301 &&
      (route.headers?.Location ?? route.headers?.location) === "/",
  );
  check(enRedirect !== undefined, "Vercel adapter manifest must redirect /en to /");
  const esRedirect = routes.some(
    (route) =>
      route?.status >= 300 &&
      route.status < 400 &&
      ["^/es$", "^/es/$", "^/es/?$"].includes(route.src),
  );
  check(!esRedirect, "Vercel adapter manifest must not redirect /es/");

  const serverRoutes = routes.filter((route) => route?.dest === "_render");
  for (const route of serverRoutes) {
    const src = String(route.src ?? "");
    const isAction = src.startsWith("^/_actions");
    const isAdapterScaffold =
      src.startsWith("^/_server-islands") || src.startsWith("^/_image");
    const isNotFound = src === "^/404/?$" || (src === "^/.*$" && route.status === 404);
    check(isAction || isAdapterScaffold || isNotFound, `unexpected page server route in adapter manifest: ${src}`);
  }
  check(
    filesystemIndex >= 0 && serverRoutes.every((route) => routes.indexOf(route) > filesystemIndex),
    "adapter filesystem handler must precede server-backed fallback routes",
  );

  const functionsRoot = join(outputRoot, "functions");
  const functionEntries = (await isDirectory(functionsRoot))
    ? await readdir(functionsRoot, { withFileTypes: true })
    : [];
  const functionDirectories = functionEntries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  check(functionDirectories.includes("_render.func"), "Vercel adapter did not emit the internal render function");
  check(
    functionDirectories.every((directory) => directory === "_render.func"),
    `unexpected server function(s) emitted: ${functionDirectories.filter((directory) => directory !== "_render.func").join(", ")}`,
  );

  const adapterStaticRoot = join(outputRoot, "static");
  check(await hasRequiredPages(adapterStaticRoot), "Vercel adapter static output is missing a required page");
  check(
    staticRoots.some((staticRoot) => staticRoot === adapterStaticRoot),
    "static page verification did not use the Vercel adapter static output",
  );

  check(
    !routes.some((route) => /api\/?contact|api-contact/i.test(String(route?.src ?? ""))),
    "Vercel adapter manifest contains a manual contact API route",
  );
  check(
    !configText.includes("server:defer") && !configText.includes("ServerIsland"),
    "Vercel adapter manifest contains an explicit Server Island marker",
  );
}

async function main() {
  const candidates = [
    join(ROOT, ".vercel", "output", "static"),
    join(ROOT, "dist", "client"),
    join(ROOT, "dist"),
  ];
  const staticRoots = [];
  for (const candidate of candidates) {
    if ((await isDirectory(candidate)) && (await hasRequiredPages(candidate))) {
      if (!staticRoots.includes(candidate)) staticRoots.push(candidate);
    }
  }
  check(staticRoots.length > 0, "no static output root contains all Home and CV page artifacts");

  if (staticRoots.length > 0) {
    const primaryRoot = staticRoots.find((path) => path.endsWith(join(".vercel", "output", "static"))) ?? staticRoots[0];
    const inventoryPages = {};
    for (const route of routes.filter((entry) => entry.published)) {
      const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}index.html`;
      const html = await readText(join(primaryRoot, file), route.path);
      if (html !== null) inventoryPages[route.path] = html;
    }
    failures.push(...inventoryFailures(inventoryPages, routes));
    for (const [route, page] of Object.entries(HOME_PAGES)) {
      await verifyPage(primaryRoot, route, page, { indexable: true, structured: true });
    }
    for (const [route, page] of Object.entries(BLOG_PAGES)) {
      await verifyPage(primaryRoot, route, page, { indexable: true });
    }
    for (const staticRoot of staticRoots) await verifyBlogArtifacts(staticRoot);
    for (const [route, page] of Object.entries(CASE_PAGES)) {
      await verifyPage(primaryRoot, route, page, { indexable: true, structured: true });
    }
    for (const [route, page] of Object.entries(SERVICE_PAGES)) {
      await verifyPage(primaryRoot, route, page, { indexable: true, structured: true });
    }
    for (const [route, page] of Object.entries(PARTNERSHIP_PAGES)) {
      await verifyPage(primaryRoot, route, page, { indexable: true, structured: true });
    }
    for (const [route, page] of Object.entries(CV_PAGES)) {
      await verifyPage(primaryRoot, route, page);
    }
    for (const staticRoot of staticRoots) {
      await verifySitemapAndRobots(staticRoot);
      await verifySocialImage(staticRoot);
    }
    await verifyStaticRouteBoundary(staticRoots);
  }

  await verifySourceRenderingBoundary();
  await verifyAdapterBoundary(staticRoots);

  if (failures.length > 0) {
    console.error("Services V1 SEO verification failed:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exitCode = 1;
    return;
  }

  console.log("Static site and SEO verification passed.");
  console.log(`- static page roots: ${staticRoots.map((path) => relative(ROOT, path)).join(", ")}`);
  console.log("- verified Home/blog/CV metadata, canonical, hreflang, JSON-LD, RSS, sitemap, and robots");
  console.log("- verified route-specific versioned PNG social images and 1200 × 630 dimensions");
  console.log("- verified /en redirect and static /es/ without page server fallback");
  console.log("- verified Vercel adapter boundary: static filesystem pages plus internal Actions runtime");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`Services V1 SEO verification could not run: ${error.stack ?? error.message}`);
    process.exitCode = 1;
  });
}
