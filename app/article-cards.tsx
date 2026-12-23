import { ArrowUpRight } from "lucide-react";
import type { ArticleItem } from "./articles";
import { cardImageProps } from "./media";

export default function ArticleCards({ articles }: { articles: readonly Pick<ArticleItem, "slug" | "title" | "category" | "art" | "excerpt">[] }) {
  return (
    <div className="home-stories">
      {articles.map(({ slug, art, category, title, excerpt }) => (
        <a key={slug} href={`/${slug}/`} aria-label={`Read more about ${title}`} data-reveal-self="card">
          <div className="story-art">
            <img {...cardImageProps(art)} alt="" loading="lazy" decoding="async" />
            <span>{category}</span>
          </div>
          <h3>{title}</h3>
          <p>{excerpt}</p>
          <span className="story-link">Read More <ArrowUpRight size={18} aria-hidden="true" /></span>
        </a>
      ))}
    </div>
  );
}
