"use client";

import { useState } from "react";
import ArticleCards from "../article-cards";
import BrowseFilters, { type BrowseOption } from "../browse-filters";
import type { ArticleItem } from "../articles";

type ListingArticle = Pick<ArticleItem, "slug" | "title" | "category" | "art" | "excerpt" | "courseTitle">;

export default function ArticleBrowser({ articles, options, selectedCategory }: { articles: readonly ListingArticle[]; options: readonly BrowseOption[]; selectedCategory?: string }) {
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = articles.filter(a => terms.length ? terms.every(term => [a.title,a.excerpt,a.courseTitle].join(" ").toLowerCase().includes(term)) : (!selectedCategory || a.category === selectedCategory));
  return <>
    <BrowseFilters kind="articles" value={query} onSearch={setQuery} options={options} count={results.length} />
    {results.length ? <ArticleCards articles={results} /> : (
      <div className="empty-results"><h2>No articles match your search</h2><button type="button" className="control gold" onClick={() => setQuery("")}>Clear search</button></div>
    )}
  </>;
}
