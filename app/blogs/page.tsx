import ArticleList from "./article-list";
import { siteOrigin } from "../articles";

const title = "Learning Blog | The Sheikh Academy";
const description = "Browse articles on Quran studies, memorization, Arabic and Islamic studies.";
const url = siteOrigin + "/blogs/";
const image = siteOrigin + "/media/quran-1200.webp";

export const metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" as const, images: [image] },
  twitter: { card: "summary_large_image" as const, title, description, images: [image] },
};
export const revalidate = 86400;

export default function Blog() {
  return <ArticleList />;
}
