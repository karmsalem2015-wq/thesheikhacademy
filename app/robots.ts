import type { MetadataRoute } from "next";
import { siteUrl } from "./seo";
export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV === "preview";
  return { rules: { userAgent: "*", allow: preview ? undefined : "/", disallow: preview ? "/" : ["/api/", "/admin/"] }, sitemap: siteUrl + "/sitemap.xml" };
}
