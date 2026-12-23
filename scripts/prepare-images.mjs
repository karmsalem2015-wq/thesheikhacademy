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

// Founder portrait: seamlessly replace the old top-right dark badge (x>=608, y<=188)
// using the uniform adjacent soft-focus wall pixels, then crop gently to 720x800 (9:10)
// so the Sheikh's face & glasses have generous breathing room while our new logo sits cleanly in the corner.
async function buildCleanFounderBuffer() {
  const { data, info } = await sharp("planning/about-the-founder.webp")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const outBuf = Buffer.from(data);

  // Old badge region is x=[608..799], y=[0..188]. Extend patch slightly with a 12px feather.
  const x0 = 598;
  const y1 = 196;
  const feather = 12;

  for (let y = 0; y < y1 + feather; y++) {
    for (let x = x0 - feather; x < w; x++) {
      // Sample left edge (x = x0 - feather) at same y, and bottom edge (y = y1 + feather) at same x
      const sx = Math.max(0, x0 - feather);
      const sy = Math.min(h - 1, y1 + feather);
      const leftIdx = (Math.min(y, sy) * w + sx) * 4;
      const botIdx = (sy * w + Math.max(x, sx)) * 4;

      const dx = Math.max(0, x - (x0 - feather));
      const dy = Math.max(0, (y1 + feather) - y);
      const wLeft = 1 / (dx + 1);
      const wBot = 1 / (dy + 1);
      const sum = wLeft + wBot;

      const rFill = Math.round((data[leftIdx] * wLeft + data[botIdx] * wBot) / sum);
      const gFill = Math.round((data[leftIdx + 1] * wLeft + data[botIdx + 1] * wBot) / sum);
      const bFill = Math.round((data[leftIdx + 2] * wLeft + data[botIdx + 2] * wBot) / sum);

      // Compute smooth blend alpha (1 inside badge zone, tapering to 0 across feather)
      const ax = Math.min(1, Math.max(0, (x - (x0 - feather)) / feather));
      const ay = Math.min(1, Math.max(0, ((y1 + feather) - y) / feather));
      const alpha = ax * ay;

      const idx = (y * w + x) * 4;
      outBuf[idx] = Math.round(data[idx] * (1 - alpha) + rFill * alpha);
      outBuf[idx + 1] = Math.round(data[idx + 1] * (1 - alpha) + gFill * alpha);
      outBuf[idx + 2] = Math.round(data[idx + 2] * (1 - alpha) + bFill * alpha);
    }
  }

  return sharp(outBuf, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: 40, top: 0, width: 720, height: 800 })
    .png()
    .toBuffer();
}

const cleanFounderBuf = await buildCleanFounderBuffer();
for (const [width, limit] of [
  [360, 24_000],
  [600, 44_000],
]) {
  await encode(cleanFounderBuf, "founder", width, {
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
