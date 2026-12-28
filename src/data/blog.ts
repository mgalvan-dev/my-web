import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../models/dictionary.model";

export type BlogArticle = CollectionEntry<"blog">;
export type BlogCategory = BlogArticle["data"]["category"];

export const blogCategories: Record<BlogCategory, Record<Locale, string>> = {
  "software-engineering": { es: "Ingeniería de software", en: "Software engineering" },
  "product-building": { es: "Construcción de productos", en: "Product building" },
  "applied-ai": { es: "Inteligencia artificial aplicada", en: "Applied AI" },
  "professional-career": { es: "Carrera profesional", en: "Professional career" },
};

export const blogPath = (locale: Locale, slug?: string) => {
  const base = locale === "es" ? "/es/blog/" : "/blog/";
  return slug ? `${base}${slug}/` : base;
};

export async function getPublishedArticles(locale?: Locale): Promise<BlogArticle[]> {
  const entries = await getCollection("blog", ({ data }) => !data.draft && (!locale || data.locale === locale));
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export function getArticleTranslation(article: BlogArticle, entries: BlogArticle[]) {
  if (!article.data.translationKey) return undefined;
  return entries.find((entry) =>
    entry.id !== article.id &&
    !entry.data.draft &&
    entry.data.translationKey === article.data.translationKey &&
    entry.data.locale !== article.data.locale,
  );
}

export function readingMinutes(body: string, locale: Locale) {
  const words = body.trim().split(/\s+/u).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / (locale === "es" ? 200 : 220)));
}

export function articleText(article: BlogArticle) {
  return article.body ?? article.rendered?.html.replace(/<[^>]+>/gu, " ") ?? article.data.description;
}

export function articleMetadata(article: BlogArticle) {
  return {
    title: article.data.seoTitle ?? article.data.title,
    description: article.data.seoDescription ?? article.data.description,
    ogImageAlt: article.data.socialImageAlt ?? article.data.title,
  };
}
