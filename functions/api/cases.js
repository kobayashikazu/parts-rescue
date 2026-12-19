const DEFAULT_ORIGIN = "https://parts-rescue.webmaster-kazu.com";

const ALLOWED_STATUSES = new Set([
  "reported_nla",
  "backorder",
  "found_lead",
  "resolved",
  "still_searching",
]);

const ALLOWED_SOURCES = new Set([
  "personal_experience",
  "manufacturer",
  "retailer",
  "repair_provider",
  "forum",
  "other",
]);

function canonicalOrigin(request, env) {
  try {
    const configured = new URL(String(env?.SITE_URL || DEFAULT_ORIGIN));
    if (configured.protocol === "https:" && !configured.username && !configured.password) {
      return configured.origin;
    }
  } catch {}
  return new URL(request.url).origin;
}

const normalizePart = (v) => String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 80);

function safeHttpsUrl(v) {
  const raw = String(v || "").trim();
  if (!raw) return "";
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:" || u.username || u.password) return null;
    return u.href;
  } catch {
    return null;
  }
}

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "x-content-type-options": "nosniff",
      ...extraHeaders,
    },
  });
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!env?.DB) return jsonResponse({ error: "Database unavailable" }, 503);

  const url = new URL(request.url);
  const q = String(url.searchParams.get("q") || "").trim().slice(0, 80);
  const origin = canonicalOrigin(request, env);

  const cache = typeof caches !== "undefined" ? caches.default : null;
  const feedCacheKey = new Request(`${origin}/api/cases`, { method: "GET" });
  if (!q && cache) {
    try {
      const cached = await cache.match(feedCacheKey);
      if (cached) return cached;
    } catch {}
  }

  try {
    let results;
    if (!q) {
      const res = await env.DB.prepare(
        `SELECT id, part_number, normalized_part_number, brand, appliance_model, part_name,
                report_status, candidate_number, source_type, source_url, notes, created_at, is_seed
         FROM cases
         WHERE is_public = 1
         ORDER BY created_at DESC
         LIMIT 50`
      ).all();
      results = res.results || [];
    } else {
      const partNeedle = normalizePart(q);
      const likeNeedle = `%${q}%`;
      const likePart = `%${partNeedle || q}%`;
      try {
        const res = await env.DB.prepare(
          `SELECT id, part_number, normalized_part_number, brand, appliance_model, part_name,
                  report_status, candidate_number, source_type, source_url, notes, created_at, is_seed
           FROM cases
           WHERE is_public = 1
             AND (
               normalized_part_number LIKE ?1
               OR brand LIKE ?2
               OR appliance_model LIKE ?2
               OR part_name LIKE ?2
               OR candidate_number LIKE ?2
               OR notes LIKE ?2
             )
           ORDER BY is_indexable DESC, created_at DESC
           LIMIT 50`
        ).bind(likePart, likeNeedle).all();
        results = res.results || [];
      } catch {
        const res = await env.DB.prepare(
          `SELECT id, part_number, normalized_part_number, brand, appliance_model, part_name,
                  report_status, candidate_number, source_type, source_url, notes, created_at, is_seed
           FROM cases
           WHERE is_public = 1
             AND (
               normalized_part_number LIKE ?1
               OR brand LIKE ?2
               OR appliance_model LIKE ?2
               OR part_name LIKE ?2
               OR candidate_number LIKE ?2
               OR notes LIKE ?2
             )
           ORDER BY created_at DESC
           LIMIT 50`
        ).bind(likePart, likeNeedle).all();
        results = res.results || [];
      }
    }

    const response = jsonResponse(
      { cases: results },
      200,
      { "cache-control": q ? "public, max-age=60" : "public, max-age=60, s-maxage=300" }
    );

    if (!q && cache && typeof context.waitUntil === "function") {
      context.waitUntil(cache.put(feedCacheKey, response.clone()).catch(() => {}));
    }
    return response;
  } catch (error) {
    console.error("GET /api/cases failed", error);
    return jsonResponse({ error: "Could not load cases" }, 500);
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env?.DB) return jsonResponse({ error: "Database unavailable" }, 503);

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return jsonResponse({ error: "Content-Type must be application/json" }, 415);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  if (String(body.website || "").trim()) {
    return jsonResponse({ error: "Invalid submission" }, 400);
  }
  if (body.public_ack !== "yes") {
    return jsonResponse({ error: "Please confirm the public community report acknowledgement." }, 400);
  }

  const partNumber = String(body.part_number || "").trim().slice(0, 80);
  const normalizedPart = normalizePart(partNumber);
  const brand = String(body.brand || "").trim().slice(0, 60);
  const applianceModel = String(body.appliance_model || "").trim().slice(0, 100);
  const partName = String(body.part_name || "").trim().slice(0, 120);
  const reportStatus = String(body.report_status || "").trim();
  const sourceType = ALLOWED_SOURCES.has(String(body.source_type || ""))
    ? String(body.source_type)
    : "personal_experience";
  const candidateNumber = String(body.candidate_number || "").trim().slice(0, 120);
  const notes = String(body.notes || "").trim().slice(0, 1200);
  const sourceUrl = safeHttpsUrl(body.source_url);

  if (!normalizedPart || !brand || !notes) {
    return jsonResponse({ error: "Part number, brand, and notes are required." }, 400);
  }
  if (!ALLOWED_STATUSES.has(reportStatus)) {
    return jsonResponse({ error: "Invalid report status." }, 400);
  }
  if (sourceUrl === null) {
    return jsonResponse({ error: "Source URL must be a valid https:// URL." }, 400);
  }

  const id = `case-${crypto.randomUUID()}`;
  const createdAt = new Date().toISOString();

  try {
    await env.DB.prepare(
      `INSERT INTO cases (
        id, part_number, normalized_part_number, brand, appliance_model, part_name,
        report_status, candidate_number, source_type, source_url, notes,
        contributor_type, is_public, is_seed, is_indexable, created_at
      ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, 'community', 1, 0, 0, ?12)`
    )
      .bind(
        id, partNumber, normalizedPart, brand, applianceModel, partName,
        reportStatus, candidateNumber, sourceType, sourceUrl, notes, createdAt
      )
      .run();

    const origin = canonicalOrigin(request, env);
    const cache = typeof caches !== "undefined" ? caches.default : null;
    if (cache && typeof context.waitUntil === "function") {
      context.waitUntil(
        Promise.all([
          cache.delete(new Request(`${origin}/api/cases`, { method: "GET" })),
          cache.delete(new Request(`${origin}/parts/${normalizedPart.toLowerCase()}`, { method: "GET" })),
        ]).catch(() => {})
      );
    }

    return jsonResponse(
      {
        case: {
          id,
          part_number: partNumber,
          normalized_part_number: normalizedPart,
          brand,
          appliance_model: applianceModel,
          part_name: partName,
          report_status: reportStatus,
          candidate_number: candidateNumber,
          source_type: sourceType,
          source_url: sourceUrl,
          notes,
          created_at: createdAt,
          is_seed: 0,
          is_indexable: 0,
        },
      },
      201
    );
  } catch (error) {
    console.error("POST /api/cases failed", error);
    return jsonResponse({ error: "Could not save report" }, 500);
  }
}
