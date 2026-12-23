import { notFound } from "next/navigation";
import { articleGroups, topicSlug } from "../../catalog";
import { articleCategoryDescriptions, siteOrigin } from "../../articles";
import { mediaUrl } from "../../media";
import { getBlogsData } from "../../site-data";
import ArticleList from "../article-list";

export const dynamicParams = false;
export const revalidate = 86400;
type Props = { params: Promise<{ topic: string }> };

export async function generateStaticParams() {
  const { articles } = await getBlogsData();
  return articleGroups(articles).map(g => ({topic: topicSlug(g.title)}));
}

export async function generateMetadata({ params }: Props) {
  const { topic } = await params;
  const { articles } = await getBlogsData();
  const article = articles.find(a => topicSlug(a.category) === topic);
  if (!article) notFound();
  const title = article.category + " Articles | The Sheikh Academy";
  const description = articleCategoryDescriptions[article.category];
  const url = siteOrigin + "/blogs/" + topic + "/";
  const image = siteOrigin + mediaUrl(article.art, 1200);
  return { title, description, alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [image] },
    twitter: { card: "summary_large_image" as const, title, description, images: [image] }
  };
}

export default async function BlogTopic({ params }: Props) {
  return <ArticleList topic={(await params).topic} />;
}
