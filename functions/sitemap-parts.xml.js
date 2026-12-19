const DEFAULT_ORIGIN = "https://parts-rescue.webmaster-kazu.com";

const SEED_URLS = [
  { slug: "w10116790", lastmod: "2026-07-06" },
  { slug: "wp8302967", lastmod: "2026-05-20" },
  { slug: "2203252", lastmod: "2026-05-07" },
];

function canonicalOrigin(request, env) {
  try {
    const configured = new URL(String(env?.SITE_URL || DEFAULT_ORIGIN));
    if (configured.protocol === "https:" && !configured.username && !configured.password) {
      return configured.origin;
    }
  } catch {}
  return new URL(request.url).origin;
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const origin = canonicalOrigin(request, env);

  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(`${origin}/sitemap-parts.xml`, { method: "GET" });
  if (cache) {
    try {
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
    } catch {}
  }

  let rows = [];
  if (env?.DB) {
    try {
      const res = await env.DB.prepare(
        `SELECT LOWER(normalized_part_number) AS slug, MAX(created_at) AS lastmod
         FROM cases
         WHERE is_public = 1 AND is_indexable = 1
         GROUP BY normalized_part_number
         ORDER BY lastmod DESC
         LIMIT 5000`
      ).all();
      rows = res.results || [];
    } catch {
      try {
        const res = await env.DB.prepare(
          `SELECT LOWER(normalized_part_number) AS slug, MAX(created_at) AS lastmod
           FROM cases
           WHERE is_public = 1 AND is_seed = 1
           GROUP BY normalized_part_number
           ORDER BY lastmod DESC
           LIMIT 5000`
        ).all();
        rows = res.results || [];
      } catch (err) {
        console.error("GET /sitemap-parts.xml DB fallback:", err);
      }
    }
  }

  const entries = rows.length
    ? rows.filter((r) => r.slug).map((r) => ({ slug: r.slug, lastmod: String(r.lastmod || "2026-12-19").slice(0, 10) }))
    : SEED_URLS;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((u) => `  <url><loc>${origin}/parts/${u.slug}</loc><lastmod>${u.lastmod}</lastmod><priority>0.8</priority></url>`).join("\n")}
</urlset>`;

  const response = new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=21600",
    },
  });

  if (cache && typeof context.waitUntil === "function") {
    context.waitUntil(cache.put(cacheKey, response.clone()).catch(() => {}));
  }
  return response;
}
