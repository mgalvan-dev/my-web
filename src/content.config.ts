import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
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
  }),
});

export const collections = { blog };
