import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { blogArticleSchema } from "./data/editorial.mjs";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: blogArticleSchema,
});

export const collections = { blog };
