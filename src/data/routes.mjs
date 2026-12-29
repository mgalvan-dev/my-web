export const routes = [
  { id: "home", lang: "en", path: "/", type: "home", published: true, indexable: true },
  { id: "home", lang: "es", path: "/es/", type: "home", published: true, indexable: true },
  { id: "blog", lang: "en", path: "/blog/", type: "blog", published: true, indexable: false },
  { id: "blog", lang: "es", path: "/es/blog/", type: "blog", published: true, indexable: false },
  { id: "marfen", lang: "en", path: "/work/marfen/", type: "case", published: true, indexable: true },
  { id: "marfen", lang: "es", path: "/es/trabajos/marfen/", type: "case", published: true, indexable: true },
  { id: "cv", lang: "en", path: "/cv/en/", type: "cv", published: true, indexable: false },
  { id: "cv", lang: "es", path: "/cv/es/", type: "cv", published: true, indexable: false },
];

export function getRoute(id, lang) {
  const route = routes.find((item) => item.id === id && item.lang === lang && item.published);
  if (!route) throw new Error(`Published route not found: ${id}/${lang}`);
  return route;
}

export function getAlternates(route, inventory = routes) {
  if (route.id === "blog") return [];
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
