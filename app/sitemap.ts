import type { MetadataRoute } from "next";
import { pages, projects } from "@/lib/content";
import { siteOrigin } from "@/lib/site";
import { articles } from "@/lib/articles";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((p) => p.href),
    ...projects.map((p) => "/projects/" + p.slug),
    ...articles
      .filter((a) => a.status === "Published")
      .map((a) => "/writing/" + a.slug),
  ].map((path) => ({ url: siteOrigin() + path }));
}
