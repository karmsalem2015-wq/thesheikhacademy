import ArticleList from "./article-list";

export const metadata = {
  title: "Learning Blog | The Sheikh Academy",
  description: "Browse articles on Quran studies, memorization, Arabic and Islamic studies.",
};
export const revalidate = 86400;

export default function Blog() {
  return <ArticleList />;
}
