const DEFAULT_ORIGIN = "https://parts-rescue.webmaster-kazu.com";

const SEED_CASES = [
  {
    id: "seed-maytag-w10116790",
    part_number: "W10116790",
    normalized_part_number: "W10116790",
    brand: "Maytag",
    appliance_model: "SAV4655EWW",
    part_name: "Washer seal kit",
    report_status: "reported_nla",
    candidate_number: "W10116791 (forum-reported candidate)",
    source_type: "forum",
    source_url: "https://forum.appliancepartspros.com/t/discontinued-part/413827",
    notes: "AppliancePartsPros forum staff said W10116790 was no longer available from them. In the same thread, a reply said W10116791 should work for all series. This is a forum answer, not a manufacturer bulletin; verify model/serial compatibility before ordering.",
    created_at: "2026-07-06T16:46:00Z",
    is_seed: 1,
    is_indexable: 1,
  },
  {
    id: "seed-whirlpool-wp8302967",
    part_number: "WP8302967",
    normalized_part_number: "WP8302967",
    brand: "Whirlpool",
    appliance_model: "",
    part_name: "Oven electronic control (EOC)",
    report_status: "found_lead",
    candidate_number: "FixYourBoard return-for-repair listing",
    source_type: "repair_provider",
    source_url: "https://www.fixyourboard.com/boards/WP8302967.html",
    notes: "A repair-provider page exists for this exact control-board number. The listing is a repair lead only; confirm current eligibility, diagnosis, price, warranty, and turnaround directly with the provider.",
    created_at: "2026-05-20T12:00:00Z",
    is_seed: 1,
    is_indexable: 1,
  },
  {
    id: "seed-kenmore-2203252",
    part_number: "2203252",
    normalized_part_number: "2203252",
    brand: "Kenmore",
    appliance_model: "106.50589001",
    part_name: "Freezer thermostat",
    report_status: "reported_nla",
    candidate_number: "No manufacturer substitute listed in the forum answer",
    source_type: "forum",
    source_url: "https://forum.appliancepartspros.com/t/what-are-the-2-different-part-numbers-for-thermostats-for-freezer-and-fridge/412900",
    notes: "A May 2026 AppliancePartsPros forum answer says the manufacturer discontinued 2203252 and did not list a compatible substitute. This is not a live inventory check; it does not prove no NOS or used stock exists.",
    created_at: "2026-05-07T18:35:00Z",
    is_seed: 1,
    is_indexable: 1,
  },
];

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
    const configured = new URL(String(env?.SITE_URL || DEFAULT_ORIGIN));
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

function htmlPage({ title, description, canonical, origin, robots, part, brand, model, partName, reports, related, isIndexable }) {
  const statusSet = [...new Set(reports.map((r) => REPORT_STATUS_LABELS[r.report_status] || "Community report"))];
  const reportSummary = statusSet.join(", ") || "Community report";
  const first = reports[0] || {};
  const sourceTypeLabel = SOURCE_TYPE_LABELS[first.source_type] || "community source";
  const firstDate = dateForDisplay(first.created_at);
  const modelPhrase = model ? ` for ${brand} ${model}` : ` for ${brand}`;
  const leadSentence = first.candidate_number
    ? ` Possible lead noted: ${first.candidate_number}.`
    : " No verified replacement number was listed in the cited source.";

  const directAnswer = `${part} (${brand} ${partName}) is logged as ${reportSummary.toLowerCase()}${modelPhrase} as of ${firstDate} (source: ${sourceTypeLabel}).${leadSentence} This is a community sourcing record, not a live inventory check or fitment guarantee.`;

  const candidateSummary = first.candidate_number
    ? `<p class="summary-lead"><strong>Possible lead reported:</strong> ${escapeHtml(first.candidate_number)} <span>— a lead from the cited source, not a confirmed replacement.</span></p>`
    : "";

  const citations = [...new Set(reports.map((r) => safeHttpsUrl(r.source_url)).filter(Boolean))];
  const aboutProps = [
    { "@type": "PropertyValue", name: "Part Number", value: part },
    { "@type": "PropertyValue", name: "Brand", value: brand },
  ];
  if (model) aboutProps.push({ "@type": "PropertyValue", name: "Appliance Model", value: model });

  const structuredData = isIndexable ? `<script type="application/ld+json">${safeJsonForHtml({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: "Discontinued appliance part reports", item: `${origin}/#cases` },
          { "@type": "ListItem", position: 3, name: part, item: canonical },
        ],
      },
      {
        "@type": "ItemPage",
        name: title,
        description,
        url: canonical,
        datePublished: reports[reports.length - 1]?.created_at || first.created_at,
        dateModified: first.created_at,
        inLanguage: "en-US",
        ...(citations.length ? { citation: citations } : {}),
        about: aboutProps,
      },
    ],
  })}</script>` : "";

  const editorialStatus = isIndexable
    ? "This page has a source-cited summary selected for indexing. It is still not a live stock check or an independent compatibility guarantee."
    : "This new community entry is visible in the log but has not been reviewed for search indexing. Its claim is unverified.";

  const relatedHtml = related.length
    ? `<section class="section"><h2>Related discontinued part reports</h2><div class="rel-grid">${related
        .map(
          (r) =>
            `<a class="rel-card" href="/parts/${escapeHtml(String(r.normalized_part_number || "").toLowerCase())}"><strong>${escapeHtml(r.part_number)}</strong><span>${escapeHtml(r.brand)}${r.part_name ? ` · ${escapeHtml(r.part_name)}` : ""}</span></a>`
        )
        .join("")}</div></section>`
    : "";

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
  <meta property="og:locale" content="en_US">
  <meta property="og:site_name" content="Parts Rescue">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="${escapeHtml(origin)}/og-image.png">
  <style>
    :root{--ink:#183538;--green:#0c5a4c;--muted:#65787a;--paper:#fffefa;--bg:#f4f6f1;--line:#e0e8e0;--amber:#fff4de;--amberink:#785b25}
    *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.6 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}a{color:var(--green)}.wrap{width:min(850px,calc(100% - 32px));margin:auto}.top{border-bottom:1px solid var(--line);background:rgba(244,246,241,.96)}.nav{height:64px;display:flex;align-items:center;justify-content:space-between;gap:14px}.brand{font-weight:900;letter-spacing:-.04em;text-decoration:none;color:var(--ink)}.brand em{font-style:normal;color:var(--green)}.navlinks{display:flex;gap:16px;align-items:center}.navlinks a{font-size:12px;font-weight:750;text-decoration:none;color:var(--muted)}.navlinks a:hover{color:var(--green)}.navlinks .cta-sm{background:var(--green);color:#fff;padding:8px 12px;border-radius:9px}.crumb{padding:22px 0 10px;color:var(--muted);font-size:11px}.crumb a{text-decoration:none}.hero{padding:8px 0 14px}.eyebrow{font-size:10px;text-transform:uppercase;letter-spacing:.13em;color:var(--green);font-weight:900}h1{font-size:clamp(30px,5.5vw,46px);line-height:1.05;letter-spacing:-.05em;margin:10px 0}.direct-answer{background:#edf4ed;border:1px solid #d7e6d7;border-radius:14px;padding:15px 18px;font-size:13.5px;line-height:1.65;color:var(--ink);margin:14px 0 18px}.warning{border:1px solid #efdcb7;background:var(--amber);color:var(--amberink);border-radius:11px;padding:12px 14px;font-size:11px;line-height:1.55;margin:16px 0}.summary{padding:19px;background:var(--paper);border:1px solid var(--line);border-radius:16px}.summary h2{font-size:15px;margin:0 0 8px}.summary p{font-size:12px;margin:5px 0;color:#50676a}.summary-lead{color:var(--green)!important}.summary-lead span{font-weight:500;color:var(--muted)}.section{margin:26px 0}.section h2{font-size:20px;letter-spacing:-.035em;margin:0 0 11px}.report{background:var(--paper);border:1px solid var(--line);border-radius:15px;padding:17px;margin:11px 0}.report-head{display:flex;align-items:center;justify-content:space-between;gap:10px}.status{background:#fff0e8;color:#994f36;border-radius:7px;padding:5px 8px;font-size:9px;font-weight:900;text-transform:uppercase;letter-spacing:.05em}.report time{font-size:9px;color:#82918e}.report-meta{display:flex;flex-wrap:wrap;gap:7px 13px;margin:11px 0;color:var(--muted);font-size:10px}.report-meta b{color:var(--ink)}.report-notes{white-space:pre-line;color:#405a5d;font-size:12.5px;margin:0;line-height:1.7}.candidate{display:inline-block;background:#edf5eb;color:#315d45;padding:7px 9px;border-radius:8px;font-size:10.5px;margin-top:11px}.report-source{border-top:1px solid #edf0e9;padding-top:10px;margin-top:13px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#758783;font-size:9.5px}.report-source a{font-weight:800;text-underline-offset:2px}.rel-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}.rel-card{display:block;background:var(--paper);border:1px solid var(--line);border-radius:12px;padding:13px 15px;text-decoration:none;color:var(--ink)}.rel-card strong{display:block;font:850 14px ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--green)}.rel-card span{font-size:11px;color:var(--muted)}.box{background:#eaf0e7;border-radius:14px;padding:17px;color:#53696a;font-size:11.5px}.box strong{color:var(--ink)}.button{display:inline-flex;margin-top:10px;background:var(--green);color:#fff;text-decoration:none;border-radius:10px;padding:11px 14px;font-size:11px;font-weight:850}.footer{border-top:1px solid var(--line);margin-top:35px;padding:22px 0 34px;color:var(--muted);font-size:11px}.footer-inner{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}.footer-links{display:flex;gap:14px;flex-wrap:wrap}.footer-links a{color:var(--green);text-decoration:none;font-weight:700}@media(max-width:600px){.navlinks a:not(.cta-sm){display:none}}
  </style>
  ${structuredData}
</head>
<body>
  <header class="top"><div class="wrap nav"><a class="brand" href="/">PARTS <em>RESCUE</em></a><nav class="navlinks" aria-label="Main navigation"><a href="/#cases">Reports</a><a href="/guides/discontinued-appliance-parts/">NLA Guide</a><a href="/about/">About</a><a href="/methodology/">Methodology</a><a class="cta-sm" href="/#submit">Add a report</a></nav></div></header>
  <main class="wrap">
    <nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/#cases">Discontinued appliance part reports</a> › <span>${escapeHtml(part)}</span></nav>
    <section class="hero">
      <div class="eyebrow">${escapeHtml(brand)} · appliance part report</div>
      <h1>${escapeHtml(part)} — ${escapeHtml(brand)} ${escapeHtml(partName)}</h1>
      <div class="direct-answer">${escapeHtml(directAnswer)}</div>
    </section>
    ${candidateSummary ? `<section class="summary"><h2>Possible lead in the source record</h2>${candidateSummary}<p>Verify the exact appliance model and serial range with the manufacturer or supplier before ordering.</p></section>` : ""}
    <div class="warning"><strong>Important:</strong> “NLA” can describe one supplier's inventory or a manufacturer's status at a particular time. It does not prove there is no old stock elsewhere. Candidate numbers and repair listings are not fitment guarantees.</div>
    <section class="section"><h2>What the sources report</h2>${reports.map(reportCard).join("\n")}</section>
    ${relatedHtml}
    <section class="section box"><strong>How to use this report</strong><br>${escapeHtml(editorialStatus)} Check the original source, full model number, applicable serial range, seller return terms, and current availability. See our <a href="/methodology/">Methodology &amp; Verification Policy</a>.
      <div><a class="button" href="/guides/discontinued-appliance-parts/">How to research a discontinued appliance part →</a></div>
    </section>
    <section class="section box"><strong>Have a different outcome?</strong><br>Share a source, a correction, a candidate number, or a repair result so the case log can improve.
      <div><a class="button" href="/?part=${encodeURIComponent(part)}#submit">Add a report for this part →</a></div>
    </section>
  </main>
  <footer class="footer"><div class="wrap footer-inner"><span><strong>PARTS RESCUE</strong> · Independent community sourcing notes</span><nav class="footer-links" aria-label="Footer navigation"><a href="/">Home</a><a href="/guides/discontinued-appliance-parts/">NLA Guide</a><a href="/about/">About</a><a href="/methodology/">Methodology</a><a href="/contact/">Contact</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></nav></div></footer>
</body>
</html>`;
}

function notFound() {
  const body = `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Part report not found | Parts Rescue</title></head><body style="font:16px/1.6 system-ui;max-width:700px;margin:60px auto;padding:0 20px;color:#183538"><a href="/">← Parts Rescue home</a><h1>We don't have a public report for this part number yet.</h1><p>This is not evidence that the part is unavailable. Search the community log or add a report if you have a source.</p><p><a href="/">Search Parts Rescue →</a> · <a href="/guides/discontinued-appliance-parts/">Read the NLA guide</a></p></body></html>`;
  return new Response(body, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, follow",
      "cache-control": "public, max-age=300",
    },
  });
}

async function fetchPartRows(db, normalized) {
  if (!db) {
    return SEED_CASES.filter((r) => r.normalized_part_number === normalized);
  }
  try {
    const res = await db.prepare(
      `SELECT id, part_number, normalized_part_number, brand, appliance_model, part_name,
              report_status, candidate_number, source_type, source_url, notes,
              created_at, is_seed, is_indexable
       FROM cases
       WHERE normalized_part_number = ?1 AND is_public = 1
       ORDER BY is_indexable DESC, created_at DESC
       LIMIT 30`
    ).bind(normalized).all();
    return res.results || [];
  } catch (err) {
    // Fallback if 0002_seo_indexing.sql migration has not been applied yet
    try {
      const res = await db.prepare(
        `SELECT id, part_number, normalized_part_number, brand, appliance_model, part_name,
                report_status, candidate_number, source_type, source_url, notes,
                created_at, is_seed, is_seed AS is_indexable
         FROM cases
         WHERE normalized_part_number = ?1 AND is_public = 1
         ORDER BY is_seed DESC, created_at DESC
         LIMIT 30`
      ).bind(normalized).all();
      return res.results || [];
    } catch {
      console.error("D1 lookup failed, using seed fallback:", err);
      return SEED_CASES.filter((r) => r.normalized_part_number === normalized);
    }
  }
}

async function fetchRelatedParts(db, normalized) {
  if (!db) {
    return SEED_CASES.filter((r) => r.normalized_part_number !== normalized).slice(0, 3);
  }
  try {
    const res = await db.prepare(
      `SELECT part_number, normalized_part_number, brand, part_name
       FROM cases
       WHERE is_public = 1 AND is_indexable = 1 AND normalized_part_number != ?1
       GROUP BY normalized_part_number
       ORDER BY MAX(created_at) DESC
       LIMIT 4`
    ).bind(normalized).all();
    const rows = res.results || [];
    return rows.length ? rows : SEED_CASES.filter((r) => r.normalized_part_number !== normalized).slice(0, 3);
  } catch {
    return SEED_CASES.filter((r) => r.normalized_part_number !== normalized).slice(0, 3);
  }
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

  // 2. Safe Edge Cache lookup (0 D1 reads on cache hit)
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(`${origin}/parts/${canonicalSlug}`, { method: "GET" });
  if (cache) {
    try {
      const cachedResponse = await cache.match(cacheKey);
      if (cachedResponse) return cachedResponse;
    } catch {}
  }

  const rows = await fetchPartRows(env?.DB, normalized);
  if (!rows.length) return notFound();

  const related = await fetchRelatedParts(env?.DB, normalized);
  const curated = rows.filter((r) => Number(r.is_indexable) === 1);
  const isIndexable = curated.length > 0;
  const reports = isIndexable ? curated : rows.slice(0, 5);
  const first = reports[0];

  const part = String(first.part_number || normalized);
  const brand = String(first.brand || "Appliance");
  const model = String(first.appliance_model || "").trim();
  const partName = String(first.part_name || "appliance part").trim();
  const statuses = [...new Set(reports.map((r) => REPORT_STATUS_LABELS[r.report_status] || "community report"))];

  const title = clip(`${part} (${brand} ${partName}) — ${statuses[0] || "NLA Report"} | Parts Rescue`, 68);
  const firstLead = first.candidate_number ? ` Possible lead: ${first.candidate_number}.` : "";
  const description = clip(
    `${part} for ${brand}${model ? ` ${model}` : ""} (${partName}): ${statuses.join(", ")}.${firstLead} Community report; no live stock or fitment guarantee.`,
    158
  );

  const canonical = isIndexable ? `${origin}/parts/${canonicalSlug}` : "";
  const robots = isIndexable ? "index, follow, max-snippet:-1" : "noindex, follow";
  const html = htmlPage({ title, description, canonical, origin, robots, part, brand, model, partName, reports, related, isIndexable });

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

  if (cache && typeof context.waitUntil === "function") {
    context.waitUntil(cache.put(cacheKey, response.clone()).catch(() => {}));
  }
  return response;
}
