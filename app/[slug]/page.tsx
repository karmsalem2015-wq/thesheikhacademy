import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteOrigin } from "../articles";
import { Header, TrialProvider, Whatsapp } from "../interactive";
import { mediaSrcSet, mediaUrl } from "../media";
import { getBlogsData } from "../site-data";
import SiteFooter from "../site-footer";
import "./reading.css";

export const revalidate = 86400;
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { articles } = await getBlogsData();
  return articles.map(({ slug }) => ({ slug }));
}

async function getArticle(params: Props["params"]) {
  const [{ slug }, data] = await Promise.all([params, getBlogsData()]);
  const index = data.articles.findIndex((article) => article.slug === slug);
  if (index === -1) notFound();
  return {
    ...data,
    article: data.articles[index],
    next: data.articles[(index + 1) % data.articles.length],
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { article } = await getArticle(params);
  const url = `${siteOrigin}/${article.slug}/`;
  return {
    title: `${article.title} | The Sheikh Academy`,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url,
      siteName: "The Sheikh Academy",
      images: [siteOrigin + mediaUrl(article.art, 1200)],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { article, next, contact, programs } = await getArticle(params);
  const date = new Date(article.originalDate).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
  return (
    <TrialProvider contact={contact} programs={programs}>
      <Header page="blogs" />
      <main>
        <article className="reading">
          <div className="reading-cover" data-stage="">
            <div className="shell">
              <div>
                <a href="/blogs/" data-reveal="up"><ArrowLeft size={17} /> Academy Blog</a>
                <p className="eyebrow" data-reveal="up" data-delay="1">{article.category}</p>
                <h1 data-reveal="heading" data-delay="2">{article.title}</h1>
                <p className="reading-date" data-reveal="up" data-delay="3">Originally published <time dateTime={article.originalDate}>{date}</time></p>
              </div>
              <img
                src={mediaUrl(article.art, 800)}
                srcSet={mediaSrcSet(article.art, [400, 640, 800, 960, 1200, 1440])}
                sizes="(max-width: 767px) 90vw, min(34vw, 720px)"
                width={960}
                height={640}
                alt=""
                fetchPriority="high"
                data-reveal="right"
                data-delay="2"
              />
            </div>
          </div>
          <div className="reading-body">
            <p data-reveal-self="up">{article.intro}</p>
            {article.sections.map(({ heading, paragraphs }) => (
              <section key={heading} data-reveal-self="up">
                <h2>{heading}</h2>
                {paragraphs.map((text) => <p key={text}>{text}</p>)}
              </section>
            ))}
            <a className="reading-next" href={`/${next.slug}/`} data-reveal-self="card">
              <span><small>Read next</small>{next.title}</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </article>
      </main>
      <SiteFooter contact={contact} programs={programs} />
      <Whatsapp />
    </TrialProvider>
  );
}
