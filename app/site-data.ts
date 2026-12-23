import { unstable_cache } from "next/cache";
import { articles, type ArticleItem } from "./articles";
import {
  classSessions,
  contact,
  faqs,
  featured,
  pricingDurations,
  pricingPlans,
  programs,
  steps,
  type ClassSession,
  type ContactInfo,
  type FeaturedSlide,
  type PricingDuration,
  type PricingPlan,
  type ProgramGroup,
} from "./content";
import { CACHE_TAGS, PUBLIC_REVALIDATE_SECONDS } from "./public-cache";

export interface SiteSharedData {
  contact: ContactInfo;
  programs: readonly ProgramGroup[];
}

export interface HomepageData extends SiteSharedData {
  featured: readonly FeaturedSlide[];
  steps: readonly (readonly [string, string])[];
  faqs: readonly (readonly [string, string])[];
  pricingDurations: readonly PricingDuration[];
  pricingPlans: readonly PricingPlan[];
  classSessions: readonly ClassSession[];
}

export interface PricingData extends SiteSharedData {
  durations: readonly PricingDuration[];
  plans: readonly PricingPlan[];
}

export interface BlogsData extends SiteSharedData {
  articles: readonly ArticleItem[];
}

function createCachedReader<T>(
  key: string,
  tags: string[],
  loader: () => Promise<T>,
): () => Promise<T> {
  const cached = unstable_cache(loader, [key], {
    revalidate: PUBLIC_REVALIDATE_SECONDS,
    tags,
  });
  return () =>
    process.env.NODE_ENV === "development" ? loader() : cached();
}

/**
 * Cached ISR data-access layer for all public routes.
 *
 * In development, reads fresh so live preview edits appear immediately.
 * In production, caches with Next.js tagged ISR (revalidate = 86400s + instant
 * on-demand invalidation via revalidatePublicContent / updatePublicContentNow).
 */
export const getSiteSharedData = createCachedReader<SiteSharedData>(
  "site-shared-v4",
  [CACHE_TAGS.all, CACHE_TAGS.shared, CACHE_TAGS.courses],
  async () => ({
    contact,
    programs,
  }),
);

export const getHomepageData = createCachedReader<HomepageData>(
  "site-homepage-v7",
  [
    CACHE_TAGS.all,
    CACHE_TAGS.shared,
    CACHE_TAGS.homepage,
    CACHE_TAGS.courses,
    CACHE_TAGS.pricing,
    CACHE_TAGS.faqs,
  ],
  async () => ({
    contact,
    programs,
    featured,
    steps,
    faqs,
    pricingDurations,
    pricingPlans,
    classSessions,
  }),
);

export const getPricingData = createCachedReader<PricingData>(
  "site-pricing-v5",
  [
    CACHE_TAGS.all,
    CACHE_TAGS.shared,
    CACHE_TAGS.courses,
    CACHE_TAGS.pricing,
  ],
  async () => ({
    contact,
    programs,
    durations: pricingDurations,
    plans: pricingPlans,
  }),
);

export const getBlogsData = createCachedReader<BlogsData>(
  "site-blogs-v6",
  [
    CACHE_TAGS.all,
    CACHE_TAGS.shared,
    CACHE_TAGS.courses,
    CACHE_TAGS.blogs,
  ],
  async () => ({
    contact,
    programs,
    articles,
  }),
);
