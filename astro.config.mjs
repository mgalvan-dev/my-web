import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import mdx from "@astrojs/mdx";
import { routes, getAlternates } from "./src/data/routes.mjs";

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
        const blogArticlePath = /^\/(?:es\/)?blog\/[^/]+\/$/.test(path);
        return blogArticlePath || routes.some((route) => route.path === path && route.published && route.indexable);
      },
      serialize: (item) => {
        const path = new URL(item.url).pathname;
        const route = routes.find((entry) => entry.path === path && entry.published && entry.indexable);
        if (route) item.links = getAlternates(route).map(({ lang, href }) => ({ lang, url: new URL(href, "https://mgalvan.dev").href }));
        return item;
      },
      changefreq: "monthly",
      priority: 0.7,
    }),
  ],
});
