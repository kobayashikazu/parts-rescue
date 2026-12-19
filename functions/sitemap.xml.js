const DEFAULT_ORIGIN = "https://parts-rescue.webmaster-kazu.com";

function canonicalOrigin(request, env) {
  try {
    const configured = new URL(String(env?.SITE_URL || DEFAULT_ORIGIN));
    if (configured.protocol === "https:" && !configured.username && !configured.password) {
      return configured.origin;
    }
  } catch {}
  return new URL(request.url).origin;
}

export async function onRequestGet({ request, env }) {
  const origin = canonicalOrigin(request, env);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${origin}/sitemap-pages.xml</loc><lastmod>2026-12-19</lastmod></sitemap>
  <sitemap><loc>${origin}/sitemap-parts.xml</loc><lastmod>2026-12-19</lastmod></sitemap>
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=21600",
    },
  });
}
