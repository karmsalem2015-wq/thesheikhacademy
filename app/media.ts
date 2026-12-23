export type SceneArt =
  | "hero"
  | "kids"
  | "quran"
  | "arabic"
  | "meaning"
  | "islam"
  | "qaida"
  | "conversation";

export type ProgramArt = "quran" | "arabic" | "islam";

export interface ResponsiveAsset {
  readonly file: string;
  readonly widths: readonly number[];
  readonly width: number;
  readonly height: number;
}

const SCENE_WIDTHS = [400, 640, 800, 960, 1200, 1440] as const;
const CARD_WIDTHS = [400, 640, 800, 960] as const;
const THUMB_WIDTHS = [220, 320] as const;

export const MEDIA = {
  logo: {
    file: "logo",
    widths: [120, 240, 330] as const,
    width: 330,
    height: 220,
    sizes: "(max-width: 767px) 82px, 110px",
  },
  founder: {
    file: "founder-v2",
    widths: [360, 600, 900] as const,
    width: 900,
    height: 995,
    sizes: "(max-width: 767px) min(84vw, 320px), (max-width: 1023px) 340px, min(32vw, 420px)",
  },
  heroMobile: {
    file: "hero-mobile",
    widths: [400, 640, 800] as const,
    width: 800,
    height: 597,
    media: "(max-width: 540px)",
    sizes: "100vw",
  },
  heroDesktop: {
    file: "hero",
    widths: [640, 800, 960, 1200, 1440, 1760] as const,
    width: 1760,
    height: 801,
    sizes: "(max-width: 767px) 135vw, 100vw",
  },
} as const;

export const CARD_SIZES =
  "(max-width: 767px) 90vw, (max-width: 1023px) 29vw, min(25vw, 550px)";
export const THUMB_SIZES = "(max-width: 767px) 84px, 160px";

export function mediaUrl(file: string, width: number): string {
  return `/media/${file}-${width}.webp`;
}

export function mediaSrcSet(file: string, widths: readonly number[]): string {
  return widths.map((w) => `${mediaUrl(file, w)} ${w}w`).join(", ");
}

export function sceneImageProps(art: SceneArt) {
  if (art === "hero") {
    return {
      src: mediaUrl(MEDIA.heroDesktop.file, 1440),
      srcSet: mediaSrcSet(MEDIA.heroDesktop.file, MEDIA.heroDesktop.widths),
      sizes: MEDIA.heroDesktop.sizes,
      mobileSource: {
        media: MEDIA.heroMobile.media,
        srcSet: mediaSrcSet(MEDIA.heroMobile.file, MEDIA.heroMobile.widths),
        sizes: MEDIA.heroMobile.sizes,
      },
    };
  }
  const sizes =
    art === "conversation"
      ? "(max-width: 767px) 100vw, 89vw"
      : "(max-width: 767px) 100vw, 70vw";
  return {
    src: mediaUrl(art, 1200),
    srcSet: mediaSrcSet(art, SCENE_WIDTHS),
    sizes,
    mobileSource: null,
  };
}

export function thumbImageProps(art: SceneArt) {
  return {
    src: mediaUrl(art, 220),
    srcSet: mediaSrcSet(art, THUMB_WIDTHS),
    sizes: THUMB_SIZES,
    width: 320,
    height: art === "hero" ? 146 : 213,
  };
}

export function cardImageProps(art: Exclude<SceneArt, "hero">) {
  return {
    src: mediaUrl(art, 800),
    srcSet: mediaSrcSet(art, CARD_WIDTHS),
    sizes: CARD_SIZES,
    width: 960,
    height: 640,
  };
}

/**
 * Picks the smallest responsive WebP candidate matching the current viewport & DPR
 * so background slide preloading on mobile never fetches desktop 1440w/1760w assets.
 */
export function pickScenePreloadUrl(
  art: SceneArt,
  viewportWidth: number,
  dpr = 1,
): string {
  const safeDpr = Math.min(Math.max(dpr || 1, 1), 2);
  if (art === "hero" && viewportWidth <= 540) {
    const target = viewportWidth * safeDpr;
    const width =
      MEDIA.heroMobile.widths.find((w) => w >= target) ??
      MEDIA.heroMobile.widths[MEDIA.heroMobile.widths.length - 1];
    return mediaUrl(MEDIA.heroMobile.file, width);
  }

  const coverage =
    art === "hero"
      ? viewportWidth <= 767
        ? 1.35
        : 1
      : viewportWidth <= 767
        ? 1
        : art === "conversation"
          ? 0.89
          : 0.7;

  const target = viewportWidth * coverage * safeDpr;
  const widths: readonly number[] =
    art === "hero" ? MEDIA.heroDesktop.widths : SCENE_WIDTHS;
  const chosen = widths.find((w) => w >= target) ?? widths[widths.length - 1];
  return mediaUrl(art, chosen);
}

/** Independently authored course images. Small derivatives stop thumbnails downloading card-size art. */
export function courseImageProps(pageSlug: string, thumbnail = false) {
  const base = "/media/course-" + pageSlug;
  return thumbnail
    ? { src: base + "-220.webp", srcSet: base + "-220.webp 220w, " + base + "-320.webp 320w", sizes: THUMB_SIZES, width: 320, height: 180 }
    : { src: base + ".webp", srcSet: base + "-320.webp 320w, " + base + "-640.webp 640w, " + base + ".webp 768w", sizes: CARD_SIZES, width: 768, height: 432 };
}
