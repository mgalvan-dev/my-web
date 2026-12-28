export const routes = [
  { id: "home", lang: "en", path: "/", type: "home", published: true, indexable: true },
  { id: "home", lang: "es", path: "/es/", type: "home", published: true, indexable: true },
  { id: "blog", lang: "en", path: "/blog/", type: "blog", published: true, indexable: true },
  { id: "blog", lang: "es", path: "/es/blog/", type: "blog", published: true, indexable: true },
  { id: "marfen", lang: "en", path: "/work/marfen/", type: "case", published: true, indexable: true },
  { id: "marfen", lang: "es", path: "/es/trabajos/marfen/", type: "case", published: true, indexable: true },
  { id: "custom-software", lang: "en", path: "/services/custom-software-development/", type: "service", published: true, indexable: true },
  { id: "custom-software", lang: "es", path: "/es/servicios/software-a-medida/", type: "service", published: true, indexable: true },
  { id: "automation", lang: "en", path: "/services/automation-and-integrations/", type: "service", published: true, indexable: true },
  { id: "automation", lang: "es", path: "/es/servicios/automatizacion-e-integraciones/", type: "service", published: true, indexable: true },
  { id: "applied-ai", lang: "en", path: "/services/applied-ai/", type: "service", published: true, indexable: true },
  { id: "applied-ai", lang: "es", path: "/es/servicios/inteligencia-artificial-aplicada/", type: "service", published: true, indexable: true },
  { id: "web-development", lang: "en", path: "/services/web-development/", type: "service", published: true, indexable: true },
  { id: "web-development", lang: "es", path: "/es/servicios/desarrollo-web/", type: "service", published: true, indexable: true },
  { id: "partnership", lang: "en", path: "/partnerships/", type: "partnership", published: true, indexable: true },
  { id: "partnership", lang: "es", path: "/es/colaboraciones/", type: "partnership", published: true, indexable: true },
  { id: "cv", lang: "en", path: "/cv/en/", type: "cv", published: true, indexable: false },
  { id: "cv", lang: "es", path: "/cv/es/", type: "cv", published: true, indexable: false },
];

export function getRoute(id, lang) {
  const route = routes.find((item) => item.id === id && item.lang === lang && item.published);
  if (!route) throw new Error(`Published route not found: ${id}/${lang}`);
  return route;
}

export function getAlternates(route, inventory = routes) {
  const matches = inventory.filter((item) => item.id === route.id && item.published && item.indexable === route.indexable);
  if (matches.length < 2) return [];
  const result = matches.map((item) => ({ lang: item.lang, href: item.path }));
  const fallback = matches.find((item) => item.lang === "en");
  if (fallback) result.push({ lang: "x-default", href: fallback.path });
  return result;
}

export function getTranslation(route, lang) {
  return routes.find((item) => item.id === route.id && item.lang === lang && item.published && item.indexable === route.indexable);
}

export function getContactService(path) {
  const route = routes.find((item) => item.path === path && item.published);
  const serviceByRoute = {
    "custom-software": "software",
    "automation": "automation",
    "applied-ai": "ai",
    "web-development": "web",
    "partnership": "partnership",
  };
  return route ? serviceByRoute[route.id] : undefined;
}
