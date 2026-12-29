import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import mdx from "@astrojs/mdx";
import { routes, getAlternates } from "./src/data/routes.mjs";
import { readEditorialSource } from "./src/data/editorial.mjs";

const publishedBlogLocales = readEditorialSource().locales;

export default defineConfig({
  output: "static",
  adapter: vercel(),
  site: "https://mgalvan.dev",
  trailingSlash: "always",
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
    },
  },
  security: {
    actionBodySizeLimit: 32 * 1024,
  },
  redirects: {
    "/en/": "/",
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        const route = routes.find((entry) => entry.path === path && entry.published);
        if (route?.id === "blog") return publishedBlogLocales.has(route.lang);
        if (/^\/(?:es\/)?blog\/[^/]+\/$/.test(path)) return true;
        return Boolean(route?.published && route.indexable);
      },
      serialize: (item) => {
        const path = new URL(item.url).pathname;
        const route = routes.find((entry) => entry.path === path && entry.published && entry.indexable);
        if (route) item.links = getAlternates(route).map(({ lang, href }) => ({ lang, url: new URL(href, "https://mgalvan.dev").href }));
        if (routes.some((entry) => entry.id === "blog" && entry.path === path) && publishedBlogLocales.size > 1) {
          item.links = routes
            .filter((entry) => entry.id === "blog" && publishedBlogLocales.has(entry.lang))
            .map((entry) => ({ lang: entry.lang, url: new URL(entry.path, "https://mgalvan.dev").href }))
            .concat([{ lang: "x-default", url: "https://mgalvan.dev/blog/" }]);
        }
        return item;
      },
      changefreq: "monthly",
      priority: 0.7,
    }),
  ],
});
