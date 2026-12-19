# Parts Rescue (Cloudflare Pages + D1 Free-Tier Optimized)

A blazing-fast, SEO-first community case log for discontinued / NLA (No Longer Available) appliance parts, engineered to stay comfortably within the Cloudflare Free Tier.

## Architecture Highlights

- **Zero Workers overhead for static pages**: `/` and `/guides/discontinued-appliance-parts/` are pure static HTML served directly from Cloudflare CDN (no `_middleware.js`).
- **Edge Cache (`caches.default`)**: Dynamic `/parts/:slug`, `/sitemap.xml`, and default `/api/cases` responses are cached at the edge, eliminating redundant D1 reads on repeat visits.
- **Instant Cache Invalidation**: New submissions via `POST /api/cases` asynchronously purge only the affected `/parts/:slug` and `/api/cases` cache entries.
- **SEO Best Practices**:
  - 301 canonical redirects for uppercase/hyphenated part slugs (`/parts/W101-16790` -> `/parts/w10116790`).
  - Curated indexing gate (`is_indexable = 1` for `index,follow`, new UGC defaults to `noindex,follow`).
  - Optimized D1 composite indexes minimizing `Rows Read`.
  - Zero third-party fonts or CDN requests.

## Quick Start (GitHub -> Cloudflare Pages)

### 1. Set your production domain in static HTML
Replace the `__PARTS_RESCUE_SITE_URL__` placeholder in `public/index.html` and `public/guides/discontinued-appliance-parts/index.html`:

```bash
npm run set-url -- https://your-domain.com
```

### 2. Create D1 Database & apply migrations
```bash
npm install
npx wrangler d1 create parts-rescue-db
```
Copy the `database_id` from the output into `wrangler.toml`, then run:

```bash
npm run db:migrate:remote
```

### 3. Push to GitHub & connect Cloudflare Pages
```bash
git init
git add .
git commit -m "Initial commit: Parts Rescue Cloudflare Pages + D1"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

In the **Cloudflare Dashboard**:
1. Go to **Workers & Pages -> Create -> Pages -> Connect to Git** and select your repository.
2. **Build output directory**: `public` (Build command: leave empty).
3. **Settings -> Functions -> D1 database bindings**: Add binding `DB` -> `parts-rescue-db`.
4. **Settings -> Environment variables**: Add `SITE_URL` = `https://your-domain.com`.

## Moderating & Indexing Submissions

New community reports appear immediately in the log with `noindex, follow`. After reviewing a submission for source quality, promote it to Google's index and `sitemap.xml`:

```bash
npx wrangler d1 execute parts-rescue-db --remote --command "UPDATE cases SET is_indexable = 1 WHERE id = 'case-xxxx';"
```
