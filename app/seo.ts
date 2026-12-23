import type { Metadata } from "next";
import { contact } from "./content";

export const siteUrl = "https://thesheikhacademy.com";
export const socialImage = siteUrl + "/media/social-cover.webp";
export const academyName = "The Sheikh Academy";

export function pageMetadata(title: string, description: string, path: string, image = socialImage): Metadata {
  const canonical = new URL(path, siteUrl).href;
  const cover = new URL(image, siteUrl).href;
  return {
    title, description,
    alternates: { canonical },
    openGraph: { type: "website", siteName: academyName, title, description, url: canonical, images: [{ url: cover, alt: academyName }] },
    twitter: { card: "summary_large_image", title, description, images: [cover] },
  };
}

export const academySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": siteUrl + "/#academy",
      name: academyName, url: siteUrl + "/",
      logo: siteUrl + "/media/logo-330.webp",
      email: contact.email,
      sameAs: [contact.facebook, contact.instagram, contact.youtube],
    },
    {
      "@type": "WebSite", "@id": siteUrl + "/#website",
      name: academyName, url: siteUrl + "/",
      publisher: { "@id": siteUrl + "/#academy" },
      inLanguage: "en",
    },
  ],
};
export function jsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
