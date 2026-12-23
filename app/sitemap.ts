import type { MetadataRoute } from "next";
import { articles, siteOrigin } from "./articles";
import { articleGroups, courseGroups } from "./catalog";
import { programs } from "./content";
import { coursePageRoutes } from "./courses/course-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/courses/", "/about/", "/pricing/", "/blogs/", "/contact/", "/book/", "/privacy/", "/terms/", "/refund/",
    ...courseGroups(programs).map(group => group.href),
    ...articleGroups(articles).map(group => group.href),
    ...coursePageRoutes.map(c => "/courses/" + c.pageSlug + "/"),
  ];
  return [
    ...Array.from(new Set(paths)).map(path => ({ url: siteOrigin + path })),
    ...articles.map(article => ({ url: siteOrigin + "/" + article.slug + "/", lastModified: article.modifiedDate || article.originalDate })),
  ];
}
