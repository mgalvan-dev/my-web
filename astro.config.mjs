import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
  output: "static",
  adapter: vercel(),
  site: "https://mgalvan.dev",
  trailingSlash: "always",
  security: {
    actionBodySizeLimit: 32 * 1024,
  },
  redirects: {
    "/en/": "/",
  },
  integrations: [
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith("/cv/"),
      serialize: (item) => {
        const path = new URL(item.url).pathname;
        const paths = path === "/" || path === "/es/"
          ? ["/", "/es/"]
          : path === "/work/marfen/" || path === "/es/trabajos/marfen/"
            ? ["/work/marfen/", "/es/trabajos/marfen/"]
            : null;
        if (paths) {
          item.links = [
            { lang: "en", url: new URL(paths[0], "https://mgalvan.dev").href },
            { lang: "es", url: new URL(paths[1], "https://mgalvan.dev").href },
            { lang: "x-default", url: new URL(paths[0], "https://mgalvan.dev").href },
          ];
        }
        return item;
      },
      changefreq: "monthly",
      priority: 0.7,
    }),
  ],
});
