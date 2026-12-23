import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import {
  CACHE_CHANGE_KINDS,
  revalidatePublicContent,
  type CacheChangeKind,
} from "../../public-cache";

export const dynamic = "force-dynamic";

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PATH_RE = /^\/[a-z0-9/_-]*$/i;

function safeSecretEqual(expected: string, provided: string): boolean {
  const a = createHash("sha256").update(expected, "utf8").digest();
  const b = createHash("sha256").update(provided, "utf8").digest();
  return timingSafeEqual(a, b);
}

function readToken(request: NextRequest): string | null {
  const auth = request.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) {
    const token = auth.slice(7).trim();
    if (token) return token;
  }
  const headerToken = request.headers.get("x-revalidate-secret")?.trim();
  return headerToken || null;
}

function jsonNoStore(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET?.trim();
  if (!secret) {
    return jsonNoStore(
      { ok: false, error: "Revalidation endpoint is not configured." },
      503,
    );
  }

  const token = readToken(request);
  if (!token || !safeSecretEqual(secret, token)) {
    return jsonNoStore({ ok: false, error: "Unauthorized." }, 401);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonNoStore({ ok: false, error: "Invalid JSON body." }, 400);
  }

  const body = (payload && typeof payload === "object" ? payload : {}) as Record<
    string,
    unknown
  >;

  const rawChange = typeof body.change === "string" ? body.change : "all";
  if (!CACHE_CHANGE_KINDS.includes(rawChange as CacheChangeKind)) {
    return jsonNoStore(
      {
        ok: false,
        error: `Invalid change kind. Allowed: ${CACHE_CHANGE_KINDS.join(", ")}`,
      },
      400,
    );
  }

  const slugs = Array.isArray(body.slugs)
    ? body.slugs.filter((s): s is string => typeof s === "string" && SLUG_RE.test(s))
    : [];

  const paths = Array.isArray(body.paths)
    ? body.paths.filter(
        (p): p is string =>
          typeof p === "string" &&
          PATH_RE.test(p) &&
          !p.includes("..") &&
          p.length <= 200,
      )
    : [];

  const mode = body.mode === "swr" ? "swr" : "immediate";

  const result = revalidatePublicContent(rawChange as CacheChangeKind, {
    slugs,
    paths,
    mode,
  });

  return jsonNoStore({ ok: true, ...result }, 200);
}
