import sharp from "sharp";
import { mkdir, stat, writeFile } from "node:fs/promises";

const out = "public/media";
const HARD_LIMIT = 98_000; // Strictly under 100 KB (100,000 bytes)
sharp.concurrency(2);
await mkdir(out, { recursive: true });

const force = process.argv.includes("--force");

/**
 * Width-scaled byte budgets so mobile & thumbnail variants stay genuinely light
 * instead of inflating near 98 KB, while every desktop asset stays strictly < 98 KB.
 */
function budgetForWidth(width, overrideLimit) {
  if (overrideLimit) return Math.min(overrideLimit, HARD_LIMIT);
  if (width <= 240) return 14_000;
  if (width <= 360) return 24_000;
  if (width <= 480) return 38_000;
  if (width <= 640) return 55_000;
  if (width <= 800) return 72_000;
  if (width <= 960) return 84_000;
  if (width <= 1200) return 92_000;
  return HARD_LIMIT;
}

async function searchQuality(px, limit, minQuality, maxQuality) {
  let lo = minQuality;
  let hi = maxQuality;
  let best = null;
  let bestQ = 0;

  while (lo <= hi) {
    const q = best ? Math.floor((hi + lo) / 2) : hi;
    const buf = await px
      .clone()
      .webp({ quality: q, effort: 6, smartSubsample: true })
      .toBuffer();

    if (buf.length < limit) {
      best = buf;
      bestQ = q;
      lo = q + 1;
    } else {
      hi = q - 1;
      if (!best && q === maxQuality) {
        const guess = Math.max(minQuality, Math.floor((q * limit) / buf.length));
        if (guess < hi) {
          const probe = await px
            .clone()
            .webp({ quality: guess, effort: 6, smartSubsample: true })
            .toBuffer();
          if (probe.length < limit) {
            best = probe;
            bestQ = guess;
            lo = guess + 1;
          } else {
            hi = guess - 1;
          }
        }
      }
    }
  }

  return best ? { buf: best, quality: bestQ } : null;
}

async function encode(source, name, width, options = {}) {
  const {
    maxQuality = 82,
    minCleanQuality = 44,
    limit: overrideLimit,
    extract,
  } = options;
  const limit = budgetForWidth(width, overrideLimit);
  const dest = `${out}/${name}-${width}.webp`;

  if (!force) {
    const existing = await stat(dest).catch(() => null);
    if (existing && existing.size < limit) return;
  }

  let pipeline = sharp(source);
  const meta = await pipeline.metadata();
  if (extract) {
    pipeline = pipeline.extract(extract);
  }
  const sourceWidth = extract ? extract.width : meta.width;
  if (width > sourceWidth) {
    throw new Error(`Upscale requested for ${source} (${width} > ${sourceWidth})`);
  }

  const { data, info } = await pipeline
    .resize({ width, withoutEnlargement: true })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const makePx = () =>
    sharp(data, {
      raw: { width: info.width, height: info.height, channels: info.channels },
    });

  // Pass 1: crisp, unblurred encode down to minCleanQuality.
  let chosen = await searchQuality(makePx(), limit, minCleanQuality, maxQuality);
  let denoise = 0;

  // Pass 2+: for ultra-high-frequency grain textures (e.g. embossed leather/velvet),
  // apply minimal sub-pixel noise smoothing rather than dropping into blocky low WebP quality.
  if (!chosen) {
    for (const sigma of [0.65, 0.85, 1.1]) {
      const { data: smoothData, info: smoothInfo } = await makePx()
        .blur(sigma)
        .raw()
        .toBuffer({ resolveWithObject: true });
      const smoothPx = sharp(smoothData, {
        raw: {
          width: smoothInfo.width,
          height: smoothInfo.height,
          channels: smoothInfo.channels,
        },
      });
      const attempt = await searchQuality(smoothPx, limit, 34, Math.min(maxQuality, 76));
      if (attempt) {
        chosen = attempt;
        denoise = sigma;
        break;
      }
    }
  }

  if (!chosen) {
    throw new Error(`Size budget (${limit} B) failed for ${dest}`);
  }

  await writeFile(dest, chosen.buf);
  const note = denoise ? ` smooth=${denoise}` : "";
  console.log(
    `${name.padEnd(14)} ${String(width).padStart(4)}w  ${String(info.width + "x" + info.height).padEnd(9)}  q=${String(chosen.quality).padStart(2)}  ${(chosen.buf.length / 1024).toFixed(2).padStart(6)} KB  (cap ${(limit / 1024).toFixed(0)} KB)${note}`,
  );
}

// Brand logo: rendered 80-110px CSS -> 120 (1x), 240 (2x), 330 (3x)
for (const width of [120, 240, 330]) {
  await encode("planning/brand/logo.jpeg", "logo", width, { maxQuality: 85 });
}

// Background geometric pattern: 480 mobile, 900 tablet, 1280 desktop
for (const [width, limit] of [
  [480, 34_000],
  [900, 68_000],
  [1280, 92_000],
]) {
  await encode("planning/brand/2.jpeg", "pattern", width, {
    maxQuality: 80,
    limit,
  });
}

// Founder portrait: approved replacement, preserve the original proportions and face.
for (const [width, limit] of [
  [360, 24_000],
  [600, 44_000],
  [900, 80_000],
]) {
  await encode("planning/about-the-founder-v2.webp", "founder-v2", width, {
    maxQuality: 84,
    limit,
  });
}

// Hero mobile art-directed crop (matches object-position: 92% center on 320-540px viewports)
// Original hero.png is 1860x846; right focal area around the illuminated Quran stand is x=690..1824 (1134x846, ~1.34:1)
for (const width of [400, 640, 800]) {
  await encode("planning/art/hero.png", "hero-mobile", width, {
    extract: { left: 690, top: 0, width: 1134, height: 846 },
    maxQuality: 82,
  });
}

// Hero widescreen & all 7 featured scenes + course/blog artwork
// 220 & 320 for reel filmstrip thumbs; 400-960 for cards & mobile/tablet; 1200-1760 for desktop cinema
const scenes = [
  "hero",
  "kids",
  "quran",
  "arabic",
  "meaning",
  "islam",
  "qaida",
  "conversation",
];

for (const name of scenes) {
  const source = `planning/art/${name}.png`;
  const widths =
    name === "hero"
      ? [220, 320, 640, 800, 960, 1200, 1440, 1760]
      : [220, 320, 400, 640, 800, 960, 1200, 1440];
  for (const w of widths) {
    await encode(source, name, w, { maxQuality: 82 });
  }
}

console.log("All responsive WebP assets generated under 100 KB.");
