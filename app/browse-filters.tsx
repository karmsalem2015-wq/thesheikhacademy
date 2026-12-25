"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";

export type BrowseOption = { title: string; href: string; count: number; active?: boolean };
type Props = {
  kind: "articles" | "courses";
  value: string;
  onSearch: (query: string) => void;
  options: readonly BrowseOption[];
  count: number;
};

export default function BrowseFilters({ kind, value, onSearch, options, count }: Props) {
  const [draft, setDraft] = useState(value);
  const menu = useRef<HTMLDetailsElement>(null);
  const active = value.trim() ? options[0] : (options.find(o => o.active) ?? options[0]);
  useEffect(() => { setDraft(value); }, [value]);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (menu.current?.open && !menu.current.contains(event.target as Node)) menu.current.open = false;
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        menu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <div className="browse-controls">
      <form className="browse-search" role="search" onSubmit={e => { e.preventDefault(); onSearch(draft.trim()); }}>
        <label className="browse-search-field">
          <Search size={18} aria-hidden="true" />
          <input type="search" aria-label={`Search ${kind}`} placeholder={`Search ${kind}...`} value={draft} onChange={e => setDraft(e.target.value)} />
          {draft && <button type="button" className="browse-clear" aria-label="Clear search" onClick={() => { setDraft(""); onSearch(""); }}><X size={15} /></button>}
        </label>
        <button className="browse-search-submit" type="submit">Search</button>
      </form>
      <details className="browse-dropdown" ref={menu}>
        <summary aria-label={`Filter ${kind} by category: ${active?.title} (${active?.count})`}>
          <SlidersHorizontal size={17} aria-hidden="true"/><span>{active?.title}<span className="browse-option-count"> ({value.trim() ? count : active?.count})</span></span><ChevronDown size={17} aria-hidden="true"/>
        </summary>
        <nav aria-label={`${kind} categories`}>
          {options.map(option => (
            <a key={option.href} href={option.href} aria-current={option === active ? "page" : undefined}>
              <span>{option.title}<span className="browse-option-count"> ({option.count})</span></span>{option === active && <Check size={16} aria-hidden="true"/>}
            </a>
          ))}
        </nav>
      </details>
      <span role="status" className="browse-count">{count} {count === 1 ? kind.slice(0,-1) : kind}</span>
    </div>
  );
}
