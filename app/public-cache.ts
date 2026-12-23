import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import { coursePageRoutes, coursePageHref } from "./courses/course-routes";

/**
 * Default background ISR safety net (24 hours).
 * Primary freshness comes from instant on-demand revalidation triggered
 * by the dashboard Server Actions or /api/revalidate after a publish commits.
 */
export const PUBLIC_REVALIDATE_SECONDS = 86400 as const;

export const CACHE_TAGS = {
  all: "site:all",
  shared: "site:shared",
  homepage: "site:homepage",
  courses: "site:courses",
  pricing: "site:pricing",
  blogs: "site:blogs",
  faqs: "site:faqs",
} as const;

export type CacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS] | `course:${string}` | `blog:${string}`;

export const courseTag = (slug: string): `course:${string}` => `course:${slug}`;
export const blogTag = (slug: string): `blog:${string}` => `blog:${slug}`;

// Course options are embedded in the trial form on every public page.
const CHANGE_TARGETS = {
  homepage: {
    tags: [CACHE_TAGS.homepage, CACHE_TAGS.faqs],
    paths: ["/"],
  },
  pricing: {
    tags: [CACHE_TAGS.pricing],
    paths: ["/", "/pricing", "/book"],
  },
  article: {
    tags: [CACHE_TAGS.blogs],
    paths: ["/", "/blogs", "/sitemap.xml"],
  },
  course: {
    tags: [CACHE_TAGS.courses, CACHE_TAGS.homepage, CACHE_TAGS.shared],
    paths: ["/", "/pricing", "/blogs", "/courses", "/book", "/contact", "/sitemap.xml"],
  },
  shared: {
    tags: [
      CACHE_TAGS.shared,
      CACHE_TAGS.homepage,
      CACHE_TAGS.courses,
      CACHE_TAGS.pricing,
      CACHE_TAGS.blogs,
      CACHE_TAGS.faqs,
    ],
    paths: ["/", "/pricing", "/blogs"],
  },
  all: {
    tags: [
      CACHE_TAGS.all,
      CACHE_TAGS.shared,
      CACHE_TAGS.homepage,
      CACHE_TAGS.courses,
      CACHE_TAGS.pricing,
      CACHE_TAGS.blogs,
      CACHE_TAGS.faqs,
    ],
    paths: ["/", "/pricing", "/blogs"],
  },
} as const;

export type CacheChangeKind = keyof typeof CHANGE_TARGETS;

export const CACHE_CHANGE_KINDS = Object.keys(CHANGE_TARGETS) as CacheChangeKind[];

export interface RevalidateOptions {
  /** Optional course or article slugs affected by the change. */
  slugs?: readonly string[];
  /** Optional explicit public paths to revalidate (e.g. "/master-the-art-of-quran-recitation"). */
  paths?: readonly string[];
  /**
   * "immediate" expires tags now ({ expire: 0 }) so the next visitor gets fresh content.
   * "swr" uses profile "max" for stale-while-revalidate background refresh.
   */
  mode?: "immediate" | "swr";
}

export interface RevalidationResult {
  change: CacheChangeKind;
  tags: string[];
  paths: string[];
  mode: "immediate" | "swr" | "updateTag";
  revalidatedAt: string;
}

function collectTargets(change: CacheChangeKind, options?: RevalidateOptions) {
  const base = CHANGE_TARGETS[change];
  const tags = new Set<string>(base.tags);
  const paths = new Set<string>(base.paths);

  for (const slug of options?.slugs ?? []) {
    if (change === "article") {
      tags.add(blogTag(slug));
      paths.add(`/${slug}`);
    } else if (change === "course") {
      tags.add(courseTag(slug));
      paths.add(coursePageHref(slug));
      const route = coursePageRoutes.find(c => c.id === slug || c.pageSlug === slug);
      if (route) paths.add(`/courses/${route.trackSlug}/`);
    }
  }

  for (const extraPath of options?.paths ?? []) {
    paths.add(extraPath);
  }

  return { tags: Array.from(tags), paths: Array.from(paths) };
}

/**
 * Call from Route Handlers (/api/revalidate), webhooks, or background publishers
 * after a dashboard write commits.
 */
export function revalidatePublicContent(
  change: CacheChangeKind,
  options?: RevalidateOptions,
): RevalidationResult {
  const mode = options?.mode ?? "immediate";
  const { tags, paths } = collectTargets(change, options);
  const profile = mode === "swr" ? "max" : { expire: 0 };

  for (const tag of tags) {
    revalidateTag(tag, profile);
  }

  if (change === "all") {
    revalidatePath("/", "layout");
  } else {
    for (const path of paths) {
      revalidatePath(path);
    }
  }

  return {
    change,
    tags,
    paths,
    mode,
    revalidatedAt: new Date().toISOString(),
  };
}

/**
 * Call from Dashboard Server Actions for immediate read-your-own-writes
 * consistency (Next.js 16 updateTag + revalidatePath).
 */
export function updatePublicContentNow(
  change: CacheChangeKind,
  options?: Omit<RevalidateOptions, "mode">,
): RevalidationResult {
  const { tags, paths } = collectTargets(change, options);

  for (const tag of tags) {
    updateTag(tag);
  }

  if (change === "all") {
    revalidatePath("/", "layout");
  } else {
    for (const path of paths) {
      revalidatePath(path);
    }
  }

  return {
    change,
    tags,
    paths,
    mode: "updateTag",
    revalidatedAt: new Date().toISOString(),
  };
}

/** Backward-compatible alias for publisher integrations. */
export function refreshPublishedContent(
  change: CacheChangeKind,
  options?: RevalidateOptions,
): RevalidationResult {
  return revalidatePublicContent(change, options);
}
