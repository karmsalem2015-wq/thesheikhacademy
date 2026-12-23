import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, PenLine, CalendarDays, RefreshCw, Clock } from "lucide-react";
import { articleImageAlt, siteOrigin } from "../articles";
import { topicSlug } from "../catalog";
import { Header, TrialProvider, Whatsapp } from "../interactive";
import { mediaSrcSet, mediaUrl } from "../media";
import { coursePageContent } from "../courses/course-content";
import { getBlogsData } from "../site-data";
import SiteFooter from "../site-footer";
import PageShareActions from "../page-share-actions";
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
  const article = data.articles.find((entry) => entry.slug === slug);
  if (!article) notFound();
  const related = data.articles
    .filter((entry) => article.relatedSlugs.includes(entry.slug))
    .sort((a, b) => article.relatedSlugs.indexOf(a.slug) - article.relatedSlugs.indexOf(b.slug));
  return { ...data, article, related };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { article } = await getArticle(params);
  const url = `${siteOrigin}/${article.slug}/`;
  const image = {
    url: siteOrigin + mediaUrl(article.art, 1200),
    width: 1200,
    height: 800,
    alt: articleImageAlt[article.art],
  };
  return {
    title: article.metaTitle,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.metaTitle,
      description: article.excerpt,
      url,
      siteName: "The Sheikh Academy",
      images: [image],
      ...(article.originalDate && { publishedTime: article.originalDate }),
      modifiedTime: article.modifiedDate,
      section: article.category,
    },
    twitter: {
      card: "summary_large_image",
      title: article.metaTitle,
      description: article.excerpt,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

// The source pack uses only emphasis, internal links, simple lists, tables and
// quotations. Render these as native React elements, not unchecked HTML.
function inline(text: string): ReactNode[] {
  const pattern = /\[([^\]\n]+)\]\((\/[^\s)]+)\)|\*\*(.+?)\*\*|\*([^*\n]+)\*/g;
  const elements: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const at = match.index ?? 0;
    if (at > cursor) elements.push(text.slice(cursor, at));
    if (match[1] && match[2] && !match[2].startsWith("//")) {
      elements.push(<a key={at} href={match[2]}>{inline(match[1])}</a>);
    } else if (match[3]) {
      elements.push(<strong key={at}>{inline(match[3])}</strong>);
    } else if (match[4]) {
      elements.push(<em key={at}>{match[4]}</em>);
    } else {
      elements.push(match[0]);
    }
    cursor = at + match[0].length;
  }
  if (cursor < text.length) elements.push(text.slice(cursor));
  return elements;
}

function plain(text: string): string {
  return text.replace(/\[([^\]\n]+)\]\((\/[^\s)]+)\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*([^*\n]+)\*/g, "$1");
}

function bodyParagraph(text: string, key: number): ReactNode {
  // Preserve wording and citations while giving quoted scripture its own
  // semantic block. Fragments before and after a quotation remain prose.
  const pattern = /\*("[^\n]+?")\*\s+(\((?:Qur'an|Sahih|Jami'|Sunan|Musnad)[^\n)]*\))([.]?)/g;
  const pieces: ReactNode[] = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const at = match.index ?? 0;
    const preceding = text.slice(cursor, at).trim();
    if (preceding) pieces.push(<p key={`${at}-before`}>{inline(preceding)}</p>);
    pieces.push(
      <blockquote key={at} className="reading-quote">
        <p>{match[1]}</p>
        <cite>{match[2]}{match[3]}</cite>
      </blockquote>,
    );
    cursor = at + match[0].length;
  }
  if (!pieces.length) return <p key={key}>{inline(text)}</p>;
  const trailing = text.slice(cursor).trim();
  if (trailing) pieces.push(<p key="after">{inline(trailing)}</p>);
  return <div key={key} className="reading-quoted-paragraph">{pieces}</div>;
}

function bodyBlocks(markdown: string): ReactNode[] {
  const lines = markdown.split("\n");
  const blocks: ReactNode[] = [];
  const trimCells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map(c => c.trim());
  const ordered = /^\d+[.)] /;
  const unordered = /^[-+*] /;
  const boldOrdered = /^\*\*(\d+)\.\s+/;
  const heading = /^(#{2,3}) /;
  const beginsBlock = (line: string) =>
    heading.test(line) || ordered.test(line) || unordered.test(line) || boldOrdered.test(line) ||
    line.startsWith("> ") || line.startsWith("|");
  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();
    const key = i;
    if (!line) { i++; continue; }
    const h = line.match(heading);
    if (h) {
      const content = inline(line.slice(h[0].length));
      blocks.push(h[1].length === 2 ? <h2 key={key}>{content}</h2> : <h3 key={key}>{content}</h3>);
      i++; continue;
    }
    if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = trimCells(lines[i]);
        if (!cells.every(cell => /^:?-+:?$/.test(cell))) rows.push(cells);
        i++;
      }
      const [headers = [], ...body] = rows;
      if (headers.length) blocks.push(
        <div className="reading-table-scroll" key={key} tabIndex={0} role="region" aria-label="Article table">
          <table>
            <thead><tr>{headers.map((header, j) => <th scope="col" key={j}>{inline(header)}</th>)}</tr></thead>
            <tbody>{body.map((row, n) => <tr key={n}>{row.map((cell, j) => <td key={j}>{inline(cell)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
      continue;
    }
    if (boldOrdered.test(line)) {
      // Some approved procedures use bold numbered paragraphs instead of
      // Markdown list markers. Keep their text and sequence as an ordered list.
      const items: ReactNode[] = [];
      const start = Number(line.match(boldOrdered)?.[1] ?? 1);
      while (i < lines.length && boldOrdered.test(lines[i].trim())) {
        const text = lines[i].trim().replace(boldOrdered, "**");
        items.push(<li key={i}>{bodyParagraph(text, i)}</li>);
        i++;
        let next = i;
        while (next < lines.length && !lines[next].trim()) next++;
        if (next < lines.length && boldOrdered.test(lines[next].trim())) i = next;
        else break;
      }
      blocks.push(<ol key={key} start={start}>{items}</ol>);
      continue;
    }
    if (ordered.test(line) || unordered.test(line)) {
      const isOrdered = ordered.test(line);
      const marker = isOrdered ? ordered : unordered;
      const start = isOrdered ? parseInt(line, 10) : undefined;
      const items: ReactNode[] = [];
      while (i < lines.length && marker.test(lines[i].trim())) {
        const text = lines[i].trim().replace(marker, "");
        items.push(<li key={i}>{inline(text)}</li>);
        i++;
      }
      blocks.push(isOrdered ? <ol key={key} start={start}>{items}</ol> : <ul key={key}>{items}</ul>);
      continue;
    }
    if (line.startsWith("> ")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quote.push(lines[i].trim().slice(2));
        i++;
      }
      const text = quote.join(" ");
      blocks.push(text.startsWith("**How this is taught here.")
        ? <aside className="reading-teaching" key={key}><p>{inline(text)}</p></aside>
        : <blockquote className="reading-quote" key={key}><p>{inline(text)}</p></blockquote>);
      continue;
    }
    const paragraphs: string[] = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !beginsBlock(lines[i].trim())) {
      paragraphs.push(lines[i].trim());
      i++;
    }
    blocks.push(bodyParagraph(paragraphs.join(" "), key));
  }
  return blocks;
}

function dateLabel(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
}

export default async function ArticlePage({ params }: Props) {
  const { article, related, contact, programs } = await getArticle(params);
  const url = `${siteOrigin}/${article.slug}/`;
  const categoryHref = `/blogs/${topicSlug(article.category)}/`;
  const courseHref = `/courses/${article.courseSlug}/`;
  const readingTime = Math.max(1, Math.ceil(plain(article.body).trim().split(/\s+/).length / 220));
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      headline: article.title,
      description: article.excerpt,
      image: siteOrigin + mediaUrl(article.art, 1200),
      author: { "@type": "Organization", name: "The Sheikh Academy", url: `${siteOrigin}/about/` },
      publisher: {
        "@type": "Organization",
        name: "The Sheikh Academy",
        logo: { "@type": "ImageObject", url: `${siteOrigin}/media/logo-330.webp` },
      },
      ...(article.originalDate && { datePublished: article.originalDate }),
      dateModified: article.modifiedDate,
      articleSection: article.category,
      inLanguage: "en",
      about: { "@type": "Thing", name: article.courseTitle },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: article.faq.map(({ q, a }) => ({
        "@type": "Question", name: plain(q),
        acceptedAnswer: { "@type": "Answer", text: plain(a) },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteOrigin}/` },
        { "@type": "ListItem", position: 2, name: "Blogs", item: `${siteOrigin}/blogs/` },
        { "@type": "ListItem", position: 3, name: article.category, item: siteOrigin + categoryHref },
        { "@type": "ListItem", position: 4, name: article.title },
      ],
    },
  ];

  return (
    <TrialProvider contact={contact} programs={programs}>
      <Header page="blogs" />
      <main>
        {schema.map((value) => <script key={value["@type"]} type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, "\\u003c") }} />)}
        <article className="reading">
          <div className="reading-cover" data-stage="">
            <div className="shell">
              <PageShareActions listHref="/blogs/" listLabel="All articles" title={article.title} url={url} category={article.category} />
              <div className="reading-intro">
                <nav className="reading-breadcrumb" aria-label="Breadcrumb">
                  <ol>
                    <li><a href="/">Home</a><ChevronRight size={12} aria-hidden="true" /></li>
                    <li><a href="/blogs/">Blogs</a><ChevronRight size={12} aria-hidden="true" /></li>
                    <li><a href={categoryHref}>{article.category}</a><ChevronRight size={12} aria-hidden="true" /></li>
                    <li aria-current="page">{article.title}</li>
                  </ol>
                </nav>
                <h1 data-reveal="heading" data-delay="2">{article.title}</h1>
                <p className="reading-standfirst">{inline(article.standfirst)}</p>
              </div>
              <img
                src={mediaUrl(article.art, 800)}
                srcSet={mediaSrcSet(article.art, [400, 640, 800, 960, 1200, 1440])}
                sizes="(max-width: 767px) 90vw, min(34vw, 720px)"
                width={960}
                height={640}
                alt={articleImageAlt[article.art]}
                fetchPriority="high"
                data-reveal="right"
                data-delay="2"
              />
              <dl className="reading-byline reading-meta" aria-label="Article information">
                <div className="reading-meta-card"><dt><PenLine size={16} aria-hidden="true"/>Written by</dt><dd><a href="/about/">The Sheikh Academy editorial team</a></dd></div>
                {article.originalDate && <div className="reading-meta-card"><dt><CalendarDays size={16} aria-hidden="true"/>Published</dt><dd><time dateTime={article.originalDate}>{dateLabel(article.originalDate)}</time></dd></div>}
                {article.modifiedDate !== article.originalDate && <div className="reading-meta-card"><dt><RefreshCw size={16} aria-hidden="true"/>Updated</dt><dd><time dateTime={article.modifiedDate}>{dateLabel(article.modifiedDate)}</time></dd></div>}
                <div className="reading-meta-card"><dt><Clock size={16} aria-hidden="true"/>Reading time</dt><dd>{readingTime} min read</dd></div>
              </dl>
            </div>
          </div>
          <div className="reading-body">
            <aside className="reading-takeaways" aria-labelledby="reading-takeaways-title">
              <h2 id="reading-takeaways-title">Key takeaways</h2>
              <ul>{article.keyTakeaways.map((takeaway) => <li key={takeaway}>{inline(takeaway)}</li>)}</ul>
            </aside>
            <div className="reading-copy">{bodyBlocks(article.body)}</div>
            <section className="reading-faq">
              <h2>Frequently asked questions</h2>
              {article.faq.map(({ q, a }) => (
                <details key={q}>
                  <summary>{inline(q)}</summary>
                  <p>{inline(a)}</p>
                </details>
              ))}
            </section>
            <aside className="reading-editorial">
              <p>Written by <a href="/about/">The Sheikh Academy editorial team</a>.</p>
              <p>This article is educational. For rulings on your own situation, ask a qualified teacher.</p>
            </aside>
            <section className="reading-related">
              <h2>Related reading</h2>
              <ul>
                {related.map(({ slug, title, art }) => (
                  <li key={slug}><a href={`/${slug}/`}><img src={mediaUrl(art, 400)} alt="" width={400} height={220} loading="lazy" decoding="async"/><span>{title}</span><ArrowRight size={18} aria-hidden="true" /></a></li>
                ))}
              </ul>
              <a href={`/courses/${article.trackSlug}/`}>Explore more courses in {article.trackSlug === "quran" ? "Quran Studies" : article.category}</a>
            </section>
            <aside className="reading-course">
              <p className="eyebrow">Learn with us</p>
              <h2>{article.courseTitle}</h2>
              <p>{coursePageContent[article.courseSlug]?.promise}</p>
              <p>Request two free 30-minute lessons with The Sheikh Academy.</p>
              <div className="reading-course-actions">
                <a className="control gold" href={courseHref}>See the course <ArrowRight size={17} aria-hidden="true" /></a>
                <a className="control secondary" href={`/book/?course=${encodeURIComponent(article.courseSlug)}`}>Book a free trial</a>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <SiteFooter contact={contact} programs={programs} />
      <Whatsapp />
    </TrialProvider>
  );
}
