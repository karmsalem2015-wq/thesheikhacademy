import type { MetadataRoute } from "next";
import { articles, siteOrigin } from "./articles";
import { articleGroups, courseGroups } from "./catalog";
import { programs } from "./content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/courses/", "/about/", "/pricing/", "/blogs/", "/contact/",
    ...courseGroups(programs).map(group => group.href),
    ...articleGroups(articles).map(group => group.href),
    ...articles.map(({ slug }) => `/${slug}/`),
  ];
  return paths.map((path) => ({ url: siteOrigin + path }));
}
