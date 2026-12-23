import { notFound } from "next/navigation";
import { articleGroups, topicSlug } from "../../catalog";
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
  return { title: article.category + " Articles | The Sheikh Academy", description: article.excerpt };
}

export default async function BlogTopic({ params }: Props) {
  return <ArticleList topic={(await params).topic} />;
}
