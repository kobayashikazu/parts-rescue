const REPORT_STATUS_LABELS = {
  reported_nla: "NLA reported",
  backorder: "Backorder / unavailable",
  found_lead: "Possible lead found",
  resolved: "Resolved by contributor",
  still_searching: "Still searching",
};

const SOURCE_TYPE_LABELS = {
  personal_experience: "Personal experience",
  manufacturer: "Manufacturer",
  retailer: "Parts retailer / supplier",
  repair_provider: "Repair / rebuild provider",
  forum: "Forum / repair community",
  other: "Other source",
};

function canonicalOrigin(request, env) {
  try {
    const configured = new URL(String(env?.SITE_URL || ""));
    if (configured.protocol === "https:" && !configured.username && !configured.password) {
      return configured.origin;
    }
  } catch {}
  return new URL(request.url).origin;
}

const escapeHtml = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

const normalizePart = (v) => String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 80);

function safeHttpsUrl(v) {
  try {
    const url = new URL(String(v || ""));
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

function dateForDisplay(v) {
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return "Date not provided";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric", month: "short", day: "numeric", timeZone: "UTC",
  }).format(d);
}

function clip(v, max = 158) {
  const t = String(v || "").replace(/\s+/g, " ").trim();
  return t.length <= max ? t : `${t.slice(0, max - 1).trimEnd()}…`;
}

const safeJsonForHtml = (v) =>
  JSON.stringify(v).replace(/[<>&\u2028\u2029]/g, (c) => ({
    "<": "\\u003c", ">": "\\u003e", "&": "\\u0026", "\u2028": "\\u2028", "\u2029": "\\u2029",
  }[c]));

function reportCard(report) {
  const status = REPORT_STATUS_LABELS[report.report_status] || "Community report";
  const sourceType = SOURCE_TYPE_LABELS[report.source_type] || "Community source";
  const source = safeHttpsUrl(report.source_url);
  const model = report.appliance_model ? `<span><b>Model</b> ${escapeHtml(report.appliance_model)}</span>` : "";
  const partName = report.part_name ? `<span><b>Part</b> ${escapeHtml(report.part_name)}</span>` : "";
  const candidate = report.candidate_number
    ? `<div class="candidate"><b>Possible lead reported:</b> ${escapeHtml(report.candidate_number)}</div>`
    : "";
  const sourceLink = source
    ? `<a href="${escapeHtml(source)}" rel="ugc nofollow noopener noreferrer" target="_blank">Open original source ↗</a>`
    : "<span>No source link supplied</span>";
  const editorialNote = Number(report.is_seed) === 1
    ? "Source-cited summary by Parts Rescue · not independently fitment-verified"
    : "Community report · not independently verified";

  return `<article class="report">
    <div class="report-head">
      <span class="status">${escapeHtml(status)}</span>
      <time datetime="${escapeHtml(report.created_at)}">Added ${escapeHtml(dateForDisplay(report.created_at))}</time>
    </div>
    <div class="report-meta">${model}${partName}<span><b>Information from</b> ${escapeHtml(sourceType)}</span></div>
    <p class="report-notes">${escapeHtml(report.notes)}</p>
    ${candidate}
    <div class="report-source"><span>${escapeHtml(editorialNote)}</span>${sourceLink}</div>
  </article>`;
}

function htmlPage({ title, description, canonical, robots, part, brand, reports, isIndexable }) {
  const statusSet = [...new Set(reports.map((r) => REPORT_STATUS_LABELS[r.report_status] || "Community report"))];
  const reportSummary = statusSet.join(", ") || "Community report";
  const first = reports[0] || {};
  const candidateSummary = first.candidate_number
    ? `<p class="summary-lead"><strong>Possible lead reported:</strong> ${escapeHtml(first.candidate_number)} <span>— a lead from the cited source, not a confirmed replacement.</span></p>`
    : "";

  const structuredData = isIndexable ? `<script type="application/ld+json">${safeJsonForHtml({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: new URL("/", canonical).href },
          { "@type": "ListItem", position: 2, name: "Discontinued appliance part reports", item: `${new URL("/", canonical).href}#cases` },
          { "@type": "ListItem", position: 3, name: part, item: canonical },
        ],
      },
      {
        "@type": "WebPage",
        name: title,
        description,
        url: canonical,
        dateModified: first.created_at,
        inLanguage: "en-US",
      },
    ],
  })}</script>` : "";

  const editorialStatus = isIndexable
    ? "This page has a source-cited summary selected for indexing. It is still not a live stock check or an independent compatibility guarantee."
    : "This new community entry is visible in the log but has not been reviewed for search indexing. Its claim is unverified.";

  return `<!doctype html>
<html lang="en-US">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#f4f6f1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="${robots}">
  ${canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}">` : ""}
  ${canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}">` : ""}
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Parts Rescue">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <style>
    :root{--ink:#183538;--green:#0c5a4c;--muted:#65787a;--paper:#fffefa;--bg:#f4f6f1;--line:#e0e8e0;--amber:#fff4de;--amberink:#785b25}
    *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}a{color:var(--green)}.wrap{width:min(850px,calc(100% - 32px));margin:auto}.top{border-bottom:1px solid var(--line);background:rgba(244,246,241,.96)}.nav{height:64px;display:flex;align-items:center;justify-content:space-between}.brand{font-weight:900;letter-spacing:-.04em;text-decoration:none;color:var(--ink)}.brand em{font-style:normal;color:var(--green)}.nav a:last-child{font-size:12px;font-weight:800}.crumb{padding:22px 0 10px;color:var(--muted);font-size:11px}.crumb a{text-decoration:none}.hero{padding:8px 0 18px}.eyebrow{font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--green);font-weight:900}h1{font-size:clamp(32px,6vw,49px);line-height:1.03;letter-spacing:-.055em;margin:12px 0}.lede{font-size:14px;color:#516669;max-width:720px}.warning{border:1px solid #efdcb7;background:var(--amber);color:var(--amberink);border-radius:11px;padding:12px 14px;font-size:11px;line-height:1.55;margin:18px 0}.summary{padding:19px;background:var(--paper);border:1px solid var(--line);border-radius:16px}.summary h2{font-size:15px;margin:0 0 8px}.summary p{font-size:12px;margin:5px 0;color:#50676a}.summary-lead{color:var(--green)!important}.summary-lead span{font-weight:500;color:var(--muted)}.section{margin:26px 0}.section h2{font-size:20px;letter-spacing:-.035em;margin:0 0 11px}.report{background:var(--paper);border:1px solid var(--line);border-radius:15px;padding:17px;margin:11px 0}.report-head{display:flex;align-items:center;justify-content:space-between;gap:10px}.status{background:#fff0e8;color:#994f36;border-radius:7px;padding:5px 8px;font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:.05em}.report time{font-size:9px;color:#82918e}.report-meta{display:flex;flex-wrap:wrap;gap:7px 13px;margin:11px 0;color:var(--muted);font-size:10px}.report-meta b{color:var(--ink)}.report-notes{white-space:pre-line;color:#405a5d;font-size:12px;margin:0;line-height:1.7}.candidate{display:inline-block;background:#edf5eb;color:#315d45;padding:7px 9px;border-radius:8px;font-size:10px;margin-top:11px}.report-source{border-top:1px solid #edf0e9;padding-top:10px;margin-top:13px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#758783;font-size:9px}.report-source a{font-weight:800;text-underline-offset:2px}.box{background:#eaf0e7;border-radius:14px;padding:17px;color:#53696a;font-size:11px}.box strong{color:var(--ink)}.button{display:inline-flex;margin-top:10px;background:var(--green);color:#fff;text-decoration:none;border-radius:10px;padding:11px 14px;font-size:11px;font-weight:850}.footer{border-top:1px solid var(--line);margin-top:35px;padding:20px 0 32px;color:var(--muted);font-size:10px}.footer a{color:var(--green)}
  </style>
  ${structuredData}
</head>
<body>
  <header class="top"><div class="wrap nav"><a class="brand" href="/">PARTS <em>RESCUE</em></a><a href="/#submit">Add a community report</a></div></header>
  <main class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/#cases">Discontinued appliance part reports</a> › <span>${escapeHtml(part)}</span></nav>
    <section class="hero">
      <div class="eyebrow">${escapeHtml(brand)} · appliance part report</div>
      <h1>${escapeHtml(part)} — ${escapeHtml(reportSummary)}</h1>
      <p class="lede">Community-sourced information for this appliance part number. Search results may include NLA reports, a possible replacement, or a repair lead. This page does not sell the part or check live stock.</p>
    </section>
    ${candidateSummary ? `<section class="summary"><h2>Possible lead in the source record</h2>${candidateSummary}<p>Verify the exact appliance model and serial range with the manufacturer or supplier before ordering.</p></section>` : ""}
    <div class="warning"><strong>Important:</strong> “NLA” can describe one supplier's inventory or a manufacturer's status at a particular time. It does not prove there is no old stock elsewhere. Candidate numbers and repair listings are not fitment guarantees.</div>
    <section class="section"><h2>What the sources report</h2>${reports.map(reportCard).join("\n")}</section>
    <section class="section box"><strong>How to use this report</strong><br>${escapeHtml(editorialStatus)} Check the original source, full model number, applicable serial range, seller return terms, and current availability. For electrical, gas, refrigeration, or other safety-related components, confirm with a qualified technician or authorized supplier.
      <div><a class="button" href="/guides/discontinued-appliance-parts/">How to research a discontinued appliance part →</a></div>
    </section>
    <section class="section box"><strong>Have a different outcome?</strong><br>Share a source, a correction, a candidate number, or a repair result so the case log can improve.
      <div><a class="button" href="/?part=${encodeURIComponent(part)}#submit">Add a report for this part →</a></div>
    </section>
  </main>
  <footer class="footer"><div class="wrap">Parts Rescue · Community sourcing notes · <a href="/">Search reports</a> · <a href="/guides/discontinued-appliance-parts/">Discontinued parts guide</a></div></footer>
</body>
</html>`;
}

function notFound() {
  const body = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Part report not found | Parts Rescue</title></head><body style="font:16px/1.5 system-ui;max-width:700px;margin:60px auto;padding:0 20px;color:#183538"><a href="/">Parts Rescue home</a><h1>We don't have a public report for this part number yet.</h1><p>This is not evidence that the part is unavailable. Search the community log or add a report if you have a source.</p><a href="/">Search Parts Rescue →</a></body></html>`;
  return new Response(body, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, follow",
      "cache-control": "public, max-age=300",
    },
  });
}

export async function onRequestGet(context) {
  const { request, env, params } = context;
  const rawSlug = String(params?.slug || "");
  const normalized = normalizePart(rawSlug);
  if (!normalized || rawSlug.length > 80) return notFound();

  const canonicalSlug = normalized.toLowerCase();
  const origin = canonicalOrigin(request, env);

  // 1. Canonical 301 redirect for uppercase or hyphenated slugs
  if (rawSlug !== canonicalSlug) {
    return Response.redirect(`${origin}/parts/${canonicalSlug}`, 301);
  }

  // 2. Edge Cache lookup (0 D1 reads on cache hit)
  const cache = caches.default;
  const cacheKey = new Request(`${origin}/parts/${canonicalSlug}`, { method: "GET" });
  const cachedResponse = await cache.match(cacheKey);
  if (cachedResponse) return cachedResponse;

  if (!env.DB) return new Response("Database unavailable", { status: 503 });

  try {
    const result = await env.DB.prepare(
      `SELECT id, part_number, normalized_part_number, brand, appliance_model, part_name,
              report_status, candidate_number, source_type, source_url, notes,
              created_at, is_seed, is_indexable
       FROM cases
       WHERE normalized_part_number = ?1 AND is_public = 1
       ORDER BY is_indexable DESC, created_at DESC
       LIMIT 30`
    ).bind(normalized).all();

    const rows = result.results || [];
    if (!rows.length) return notFound();

    const curated = rows.filter((r) => Number(r.is_indexable) === 1);
    const isIndexable = curated.length > 0;
    const reports = isIndexable ? curated : rows.slice(0, 5);
    const first = reports[0];

    const part = String(first.part_number || normalized);
    const brand = String(first.brand || "Appliance");
    const model = String(first.appliance_model || "").trim();
    const partName = String(first.part_name || "appliance part").trim();
    const statuses = [...new Set(reports.map((r) => REPORT_STATUS_LABELS[r.report_status] || "community report"))];

    const modelInTitle = model && model.length <= 24 ? ` ${model}` : "";
    const title = clip(`${part} — ${statuses[0] || "report"} | ${brand}${modelInTitle} | Parts Rescue`, 68);
    const firstLead = first.candidate_number ? ` Lead: ${first.candidate_number}.` : "";
    const description = clip(
      `${brand}${model ? ` ${model}` : ""} ${partName} (${part}): ${statuses.join(", ")}.${firstLead} Source-backed note; no live stock or fitment guarantee.`,
      158
    );

    const canonical = isIndexable ? `${origin}/parts/${canonicalSlug}` : "";
    const robots = isIndexable ? "index, follow, max-snippet:-1" : "noindex, follow";
    const html = htmlPage({ title, description, canonical, robots, part, brand, reports, isIndexable });

    const ttl = isIndexable ? 86400 : 300;
    const response = new Response(html, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": `public, max-age=300, s-maxage=${ttl}, stale-while-revalidate=600`,
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin",
        "x-robots-tag": robots,
      },
    });

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (error) {
    console.error("GET /parts/:slug failed", error);
    return new Response("Could not load this report.", {
      status: 500,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
}
