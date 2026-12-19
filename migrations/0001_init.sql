CREATE TABLE IF NOT EXISTS cases (
  id TEXT PRIMARY KEY,
  part_number TEXT NOT NULL,
  normalized_part_number TEXT NOT NULL,
  brand TEXT NOT NULL,
  appliance_model TEXT DEFAULT '',
  part_name TEXT DEFAULT '',
  report_status TEXT NOT NULL CHECK (
    report_status IN ('reported_nla', 'backorder', 'found_lead', 'resolved', 'still_searching')
  ),
  candidate_number TEXT DEFAULT '',
  source_type TEXT NOT NULL DEFAULT 'personal_experience',
  source_url TEXT DEFAULT '',
  notes TEXT NOT NULL,
  contributor_type TEXT DEFAULT 'community',
  is_public INTEGER NOT NULL DEFAULT 1 CHECK (is_public IN (0, 1)),
  is_seed INTEGER NOT NULL DEFAULT 0 CHECK (is_seed IN (0, 1)),
  created_at TEXT NOT NULL
);

INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, created_at
) VALUES
(
  'seed-maytag-w10116790',
  'W10116790',
  'W10116790',
  'Maytag',
  'SAV4655EWW',
  'Washer seal kit',
  'reported_nla',
  'W10116791 (forum-reported candidate)',
  'forum',
  'https://forum.appliancepartspros.com/t/discontinued-part/413827',
  'AppliancePartsPros forum staff said W10116790 was no longer available from them. In the same thread, a reply said W10116791 should work for all series. This is a forum answer, not a manufacturer bulletin; verify model/serial compatibility before ordering.',
  'editorial',
  1,
  1,
  '2026-07-06T16:46:00Z'
),
(
  'seed-whirlpool-wp8302967',
  'WP8302967',
  'WP8302967',
  'Whirlpool',
  '',
  'Oven electronic control (EOC)',
  'found_lead',
  'FixYourBoard return-for-repair listing',
  'repair_provider',
  'https://www.fixyourboard.com/boards/WP8302967.html',
  'A repair-provider page exists for this exact control-board number. The listing is a repair lead only; confirm current eligibility, diagnosis, price, warranty, and turnaround directly with the provider.',
  'editorial',
  1,
  1,
  '2026-05-20T12:00:00Z'
),
(
  'seed-kenmore-2203252',
  '2203252',
  '2203252',
  'Kenmore',
  '106.50589001',
  'Freezer thermostat',
  'reported_nla',
  'No manufacturer substitute listed in the forum answer',
  'forum',
  'https://forum.appliancepartspros.com/t/what-are-the-2-different-part-numbers-for-thermostats-for-freezer-and-fridge/412900',
  'A May 2026 AppliancePartsPros forum answer says the manufacturer discontinued 2203252 and did not list a compatible substitute. This is not a live inventory check; it does not prove no NOS or used stock exists.',
  'editorial',
  1,
  1,
  '2026-05-07T18:35:00Z'
);
