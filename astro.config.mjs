import { defineConfig } from "astro/config";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import mdx from "@astrojs/mdx";
import { routes, getAlternates } from "./src/data/routes.mjs";

function getPublishedBlogLocales(directory = new URL("./src/content/blog/", import.meta.url)) {
  const locales = new Set();
  const visit = (folder) => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) {
        visit(path);
        continue;
      }
      if (!/\.mdx?$/i.test(entry.name)) continue;
      const source = readFileSync(path, "utf8");
      const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
      if (!frontmatter) continue;
      const locale = frontmatter.match(/^locale:\s*["']?(en|es)["']?\s*(?:#.*)?$/m)?.[1];
      const draft = frontmatter.match(/^draft:\s*(true|false)\s*(?:#.*)?$/m)?.[1];
      if (locale && draft === "false") locales.add(locale);
    }
  };
  visit(directory instanceof URL ? directory.pathname : directory);
  return locales;
}

const publishedBlogLocales = getPublishedBlogLocales();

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
        const route = routes.find((entry) => entry.path === path && entry.published);
        const blogIndexHasPublishedArticles = route?.id === "blog" && publishedBlogLocales.has(route.lang);
        return blogArticlePath || blogIndexHasPublishedArticles || Boolean(route?.published && route.indexable);
      },
      serialize: (item) => {
        const path = new URL(item.url).pathname;
        const route = routes.find((entry) => entry.path === path && entry.published && entry.indexable);
        if (routes.some((entry) => entry.id === "blog" && entry.path === path) && publishedBlogLocales.has("en") && publishedBlogLocales.has("es")) {
          item.links = routes
            .filter((entry) => entry.id === "blog")
            .map((entry) => ({ lang: entry.lang, url: new URL(entry.path, "https://mgalvan.dev").href }))
            .concat([{ lang: "x-default", url: "https://mgalvan.dev/blog/" }]);
        }
        if (route) item.links = getAlternates(route).map(({ lang, href }) => ({ lang, url: new URL(href, "https://mgalvan.dev").href }));
        return item;
      },
      changefreq: "monthly",
      priority: 0.7,
    }),
  ],
});
