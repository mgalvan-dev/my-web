import type { APIRoute } from "astro";
import { renderBlogFeed } from "../../../data/blog-feed";

export const GET: APIRoute = async () => {
  return new Response(await renderBlogFeed("es"), { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" } });
};
