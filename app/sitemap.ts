import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "/about",
    "/blog",
    "/contact",
    "/cookies",
    "/faq",
    "/features",
    "/legal-notice",
    "/pricing",
    "/privacy",
    "/refund",
    "/terms",
  ].map((path) => ({ url: new URL(path, SITE_URL).toString() }));

  staticRoutes.unshift({ url: SITE_URL });

  const articleRoutes: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: new URL(`/blog/${article.slug}`, SITE_URL).toString(),
    lastModified: new Date(article.publishDate),
  }));

  return [...staticRoutes, ...articleRoutes];
}
