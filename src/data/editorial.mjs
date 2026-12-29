import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";

export const blogArticleSchema = z.object({
  title: z.string().min(1).max(120),
  description: z.string().min(1).max(320),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  locale: z.enum(["es", "en"]),
  category: z.enum(["software-engineering", "product-building", "applied-ai", "professional-career"]),
  tags: z.array(z.string().min(1)).default([]),
  draft: z.boolean().default(true),
  socialImage: z.string().optional(),
  socialImageAlt: z.string().optional(),
  translationKey: z.string().min(1).optional(),
  seoTitle: z.string().min(1).max(70).optional(),
  seoDescription: z.string().min(1).max(320).optional(),
}).refine((data) => !data.updatedAt || data.updatedAt >= data.publishedAt, {
  message: "updatedAt must be on or after publishedAt",
  path: ["updatedAt"],
});

/** @template T @param {readonly T[]} articles @returns {{ articles: T[], locales: Set<string> }} */
export function getEditorialState(articles) {
  const published = articles.filter(({ data }) => !data.draft);
  return {
    articles: published,
    locales: new Set(published.map(({ data }) => data.locale)),
  };
}

export function getArticleTranslation(article, articles) {
  if (!article.data.translationKey || article.data.draft) return undefined;
  return articles.find((entry) =>
    entry.id !== article.id &&
    !entry.data.draft &&
    entry.data.translationKey === article.data.translationKey &&
    entry.data.locale !== article.data.locale,
  );
}

function parseFrontmatter(source, filePath) {
  if (!source.startsWith("---\n") && !source.startsWith("---\r\n")) {
    throw new Error(`Missing YAML frontmatter in ${filePath}`);
  }
  const lineEnding = source.startsWith("---\r\n") ? "\r\n" : "\n";
  const start = 3 + lineEnding.length;
  const end = source.indexOf(`${lineEnding}---`, start);
  if (end < 0) throw new Error(`Unclosed YAML frontmatter in ${filePath}`);
  return blogArticleSchema.parse(parseYaml(source.slice(start, end)));
}

export function readEditorialSource(directory = new URL("../content/blog/", import.meta.url)) {
  const root = directory instanceof URL ? directory.pathname : directory;
  const articles = [];
  const visit = (folder) => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const filePath = join(folder, entry.name);
      if (entry.isDirectory()) visit(filePath);
      else if (/\.mdx?$/iu.test(entry.name)) articles.push({ data: parseFrontmatter(readFileSync(filePath, "utf8"), filePath) });
    }
  };
  visit(root);
  return getEditorialState(articles);
}
