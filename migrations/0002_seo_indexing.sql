ALTER TABLE cases
  ADD COLUMN is_indexable INTEGER NOT NULL DEFAULT 0 CHECK (is_indexable IN (0, 1));

-- Seed records are research examples with a source and a distinct explanatory note.
-- New user submissions stay public in the community log but are noindex until reviewed.
UPDATE cases SET is_indexable = 1 WHERE is_seed = 1;

-- 1. High-selectivity composite index for /parts/:slug lookups (minimizes D1 Rows Read)
CREATE INDEX IF NOT EXISTS idx_cases_part_lookup
  ON cases (normalized_part_number, is_public, is_indexable DESC, created_at DESC);

-- 2. Composite index for sitemap.xml and public indexable listings
CREATE INDEX IF NOT EXISTS idx_cases_sitemap_list
  ON cases (is_public, is_indexable, created_at DESC);

-- 3. Composite index for recent public feed (/api/cases without search query)
CREATE INDEX IF NOT EXISTS idx_cases_public_recent
  ON cases (is_public, created_at DESC);
