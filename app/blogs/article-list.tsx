import { notFound } from "next/navigation";
import { articleCategoryDescriptions } from "../articles";
import { getBlogsData } from "../site-data";
import { articleGroups, topicSlug } from "../catalog";
import ArticleBrowser from "./article-browser";
import InnerPage from "../inner-page";

export default async function ArticleList({ topic }: { topic?: string }) {
  const { articles } = await getBlogsData();
  const selected = topic ? articles.filter(a => topicSlug(a.category) === topic) : articles;
  if (!selected.length) notFound();
  return (
    <InnerPage page="blogs">
      <div className="inner-banner" data-stage="">
        <div className="shell">
          <div className="eyebrow" data-reveal="up">{topic ? "Academy Blog" : "Read and reflect"}</div>
          <h1 data-reveal="heading" data-delay="1">{topic ? selected[0].category : <>Academy <em>Blog</em></>}</h1>
          <p className="contact-lead">{topic ? articleCategoryDescriptions[selected[0].category] : "Learning articles on Quran studies, Arabic, Islamic studies and memorization."}</p>
        </div>
      </div>
      <div className="shell inner-content">
        <h2 className="sr-only">{topic ? selected[0].category + " articles" : "All articles"}</h2>
        <ArticleBrowser
          articles={articles.map(({slug,title,category,art,excerpt,courseTitle}) => ({slug,title,category,art,excerpt,courseTitle}))}
          options={[{title:"All articles",href:"/blogs/",count:articles.length,active:!topic},...articleGroups(articles).map(g => ({title:g.title,href:g.href,count:g.links.length,active:topic === topicSlug(g.title)}))]}
          selectedCategory={topic ? selected[0].category : undefined}
        />
      </div>
    </InnerPage>
  );
}
