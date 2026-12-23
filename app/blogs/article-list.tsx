import { notFound } from "next/navigation";
import { getBlogsData } from "../site-data";
import { articleGroups, topicSlug } from "../catalog";
import ArticleCards from "../article-cards";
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
        </div>
      </div>
      <div className="shell inner-content">
        <div className="browse-bar" data-reveal-self="up">
          <div className="browse-links" role="group" aria-label="Blog categories">
            <a href="/blogs/" aria-current={!topic ? "page" : undefined}>All articles</a>
            {articleGroups(articles).map(g => (
              <a key={g.href} href={g.href} aria-current={topic === topicSlug(g.title) ? "page" : undefined}>{g.title}</a>
            ))}
          </div>
        </div>
        <ArticleCards articles={selected} />
      </div>
    </InnerPage>
  );
}
