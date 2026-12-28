import { getPublishedArticles, blogCategories, blogPath } from "./blog";
import type { Locale } from "../models/dictionary.model";

const site = "https://mgalvan.dev";
const xml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");

export async function renderBlogFeed(locale: Locale) {
  const articles = await getPublishedArticles(locale);
  const lastBuild = articles
    .map(({ data }) => data.updatedAt ?? data.publishedAt)
    .reduce<Date | undefined>((latest, date) => !latest || date > latest ? date : latest, undefined);
  const title = locale === "es" ? "Marco Galván — Ingeniería de software y construcción de productos" : "Marco Galván — Software Engineer & Product Builder";
  const description = locale === "es"
    ? "Notas sobre ingeniería de software, construcción de productos, IA aplicada y carrera profesional."
    : "Notes on software engineering, product building, applied AI, and professional growth.";
  const path = locale === "es" ? "/es/blog/" : "/blog/";
  const items = articles.map((article) => {
    const url = new URL(blogPath(locale, article.data.slug), site).href;
    return `<item><title>${xml(article.data.title)}</title><description>${xml(article.data.description)}</description><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${article.data.publishedAt.toUTCString()}</pubDate><category>${xml(blogCategories[article.data.category][locale])}</category><dc:creator>Marco Galván</dc:creator></item>`;
  }).join("");
  const self = new URL(`${path}rss.xml`, site).href;
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>${xml(title)}</title><link>${new URL(path, site).href}</link><description>${xml(description)}</description><language>${locale === "es" ? "es-AR" : "en"}</language><atom:link href="${self}" rel="self" type="application/rss+xml"/>${lastBuild ? `<lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>` : ""}${items}</channel></rss>`;
}
