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
  const body = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /*?q=
Disallow: /*?part=

Sitemap: ${origin}/sitemap.xml
`;
  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
