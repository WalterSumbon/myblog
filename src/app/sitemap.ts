import type { MetadataRoute } from "next";
import { posts, projects } from "#site/content";
import { siteConfig } from "@/config/site";

/** Generates a sitemap.xml for search engine crawlers. */
export default function sitemap(): MetadataRoute.Sitemap {
  const blogEntries = posts
    .filter((p) => p.published)
    .map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.date),
    }));

  const projectEntries = projects
    .filter((p) => p.published)
    .map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      lastModified: new Date(project.date),
    }));

  return [
    { url: siteConfig.url, lastModified: new Date() },
    { url: `${siteConfig.url}/blog`, lastModified: new Date() },
    { url: `${siteConfig.url}/projects`, lastModified: new Date() },
    { url: `${siteConfig.url}/about`, lastModified: new Date() },
    ...blogEntries,
    ...projectEntries,
  ];
}
