function canonicalOrigin(request, env) {
  try {
    const configured = new URL(String(env?.SITE_URL || ""));
    if (configured.protocol === "https:" && !configured.username && !configured.password) {
      return configured.origin;
    }
  } catch {}
  return new URL(request.url).origin;
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const origin = canonicalOrigin(request, env);

  const cache = caches.default;
  const cacheKey = new Request(`${origin}/sitemap.xml`, { method: "GET" });
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const urls = [
    { loc: `${origin}/`, lastmod: "2026-12-17", priority: "1.0" },
    { loc: `${origin}/guides/discontinued-appliance-parts/`, lastmod: "2026-12-17", priority: "0.9" },
  ];

  if (env.DB) {
    try {
      const { results } = await env.DB.prepare(
        `SELECT LOWER(normalized_part_number) AS slug, MAX(created_at) AS lastmod
         FROM cases
         WHERE is_public = 1 AND is_indexable = 1
         GROUP BY normalized_part_number
         ORDER BY lastmod DESC
         LIMIT 5000`
      ).all();

      for (const row of results || []) {
        if (!row.slug) continue;
        urls.push({
          loc: `${origin}/parts/${row.slug}`,
          lastmod: String(row.lastmod || "2026-12-17").slice(0, 10),
          priority: "0.8",
        });
      }
    } catch (err) {
      console.error("GET /sitemap.xml DB error", err);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`).join("\n")}
</urlset>`;

  const response = new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=21600",
    },
  });

  context.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
