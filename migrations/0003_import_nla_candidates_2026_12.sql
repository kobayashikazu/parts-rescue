-- Migration 0003: Import curated NLA appliance part candidates (2026-12-19)
-- Source: parts-rescue-nla-candidates-2026-12.csv
-- Policy:
--   * Existing 3 seed parts (W10116790, WP8302967, 2203252) are skipped to avoid duplicates.
--   * Tier1 & Tier2 (37 parts): is_public = 1, is_indexable = 1 (indexed & included in sitemap-parts.xml).
--   * Tier3 (6 parts, needs model/part identification): is_public = 1, is_indexable = 0 (noindex until enriched).

INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-whirlpool-wpw10308315', 'WPW10308315', 'WPW10308315', 'Whirlpool', 'GFE461LVB0', 'Oven control board',
  'reported_nla', 'FixYourBoard repair service $160 (repair lead)', 'repair_provider', 'https://partsdr.com/part/wpw10308315-oven-control-board', 'Appliance type: Range/Oven. Reported status (2026-12-19): NLA reported. Also listed as W10308315. PartsDr says discontinued no substitute. FixYourBoard page https://www.fixyourboard.com/boards/W10308315.html',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-whirlpool-w10125294', 'W10125294', 'W10125294', 'Whirlpool', '', 'Main control board',
  'found_lead', 'FixYourBoard rebuilt in-stock $300 + $50 core (repair lead)', 'repair_provider', 'https://mail.fixyourboard.com/legacy/in_stock.html', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. Alternates include 7601P214-60 and 879478. Fits Admiral Jenn-Air Magic Chef Maytag Whirlpool ovens per listing.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-whirlpool-3148933', '3148933', '3148933', 'Whirlpool', 'RS677PXV0', 'Thermostat',
  'reported_nla', 'No manufacturer substitute listed in forum answer', 'forum', 'https://www.appliancepartspros.com/answers-for-whirlpool-thermostat-oven-3148933-ap3028617-question-180488.html', 'Appliance type: Oven. Reported status (2026-12-19): Discontinued no substitute. OEM9085860. Do not claim NOS proves availability.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-whirlpool-2211236', '2211236', '2211236', 'Whirlpool', '', '',
  'reported_nla', 'No substitute listed. Refurbishing company suggested', 'retailer', 'https://partsdr.com/part/wpl2211236', 'Reported status (2026-12-19): NLA reported. Part name and model unknown. Needs model identification before publishing.',
  'editorial', 1, 1, 0, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-whirlpool-8303301', '8303301', '8303301', 'Whirlpool', '', '',
  'reported_nla', 'No lead recorded', 'retailer', 'https://appliancemasters.com/wpl/product/8303301/', 'Reported status (2026-12-19): NLA discontinued. Listing only. Needs model identification.',
  'editorial', 1, 1, 0, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-whirlpool-w10177852', 'W10177852', 'W10177852', 'Whirlpool', '', '',
  'reported_nla', 'No lead recorded', 'retailer', 'https://appliancemasters.com/wpl/product/w10177852/', 'Reported status (2026-12-19): NLA discontinued. Listing only. Needs model identification.',
  'editorial', 1, 1, 0, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-whirlpool-4365569', '4365569', '4365569', 'Whirlpool', '', 'Microwave door lens / cover',
  'reported_nla', 'No replacement available per forum answer', 'forum', 'https://forum.appliancepartspros.com/t/discontinued-whirlpool-part/304726', 'Reported status (2026-12-19): Discontinued no replacement. Related door part 4313075 also discontinued per same thread.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-maytag-ap4117056', 'AP4117056', 'AP4117056', 'Maytag', 'MDG51PDAWW22', 'Circuit board',
  'reported_nla', 'Mountain Electronics repair consultation suggested', 'forum', 'https://www.reddit.com/r/Laundromats/comments/tqe1g2/maytag_dryer_circuit_board_needs_to_be_replaced/', 'Appliance type: Dryer. Reported status (2026-12-19): No longer being made. Also marked Phase 8 Op A137279. Commercial dryer context.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-maytag-wpy23002897', 'WPY23002897', 'WPY23002897', 'Maytag', 'MFR40PDCTS', 'Door switch assembly',
  'reported_nla', 'No lead found in thread. Distributor alternate-name search suggested', 'forum', 'https://www.reddit.com/r/Laundromats/comments/tqe1g2/maytag_dryer_circuit_board_needs_to_be_replaced/', 'Appliance type: Dryer. Reported status (2026-12-19): Discontinued. Poster said Maytag/Whirlpool confirmed discontinued.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-maytag-31001746', '31001746', '31001746', 'Maytag', 'MCE8000AYW', 'Heating element',
  'reported_nla', 'Restring kit lead (Angel Obsolete Parts)', 'forum', 'https://forum.appliancepartspros.com/t/discontinued-heating-element/284644', 'Appliance type: Dryer. Reported status (2026-12-19): Discontinued no replacement. Forum states Whirlpool/Maytag confirmed discontinued no replacement. Restring is repair lead only.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-maytag-59001106', '59001106', '59001106', 'Maytag', 'MMV5186AAS', 'Vent grille',
  'reported_nla', 'No comparable found in thread', 'forum', 'https://www.reddit.com/r/appliancerepair/comments/15af835/part_discontinued/', 'Appliance type: Microwave. Reported status (2026-12-19): Discontinued. eBay suggested but poster reported no luck.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-maytag-33003028', '33003028', '33003028', 'Maytag', 'MDG550AWW', 'Control board',
  'reported_nla', 'Used online lead suggested', 'forum', 'https://www.justanswer.com/appliance/ktwaw-maytag-support-mdg550aww-dryer-control-panel.html', 'Appliance type: Dryer. Reported status (2026-12-19): Discontinued. Answer recommends considering new dryer given age/cost. Record as unresolved.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-maytag-33001129', '33001129', '33001129', 'Maytag', '', 'Control board',
  'found_lead', 'Mountain Electronics repair $95', 'repair_provider', 'https://mountainelectronics.com/product/maytag-top-load-washer-or-dryer-control-board-with-or-without-battery-back-up-repair/', 'Appliance type: Washer/Dryer. Reported status (2026-12-19): Repair lead available. Alternates listed: 206781 2-6781 63090510.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-maytag-w10130081', 'W10130081', 'W10130081', 'Maytag', '', 'Single dryer control board',
  'found_lead', 'Mountain Electronics repair $75', 'repair_provider', 'https://mountainelectronics.com/product/maytag-single-dryer-control-board-repair/', 'Reported status (2026-12-19): Repair lead available. Alternates include JUP125A 2205465 63400610 63801370.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wb27t10242', 'WB27T10242', 'WB27T10242', 'GE', '', 'Control board',
  'found_lead', 'Circuit Board Medics repair $479.98', 'repair_provider', 'https://circuitboardmedics.com/wb27t10242-ge-oven-control-board-repair/', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. Alternates include WB27K5313 AP2632907 875270. Symptoms: F1 not reaching temp will not turn off.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wb27t10264', 'WB27T10264', 'WB27T10264', 'GE', '', 'Control board',
  'found_lead', 'Circuit Board Medics repair $479.98', 'repair_provider', 'https://circuitboardmedics.com/wb27t10264-oven-control-board-repair/', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. Alternates include WB27K5299 844426. Symptoms: F1 exceeds setpoint no bake/broil.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wb27x25335', 'WB27X25335', 'WB27X25335', 'GE', '', 'Control board',
  'found_lead', 'Circuit Board Medics repair $219.99', 'repair_provider', 'https://circuitboardmedics.com/wb27x25335-oven-control-board-repair/', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. Alternates include WB27K10450 4465021.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wb27k10176', 'WB27K10176', 'WB27K10176', 'GE', '', 'Control board',
  'found_lead', 'Circuit Board Medics repair $239.99', 'repair_provider', 'https://circuitboardmedics.com/wb27k10176-oven-control-board-repair/', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. Alternates include AP3868764 1167048.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wb12k0019', 'WB12K0019', 'WB12K0019', 'GE', '', 'Control head',
  'found_lead', 'FixYourBoard rebuilt in-stock $299 + $50 core', 'repair_provider', 'https://mail.fixyourboard.com/legacy/in_stock.html', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. Also listed as WB12K19.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wb27k5103', 'WB27K5103', 'WB27K5103', 'GE', '', 'Main control board',
  'found_lead', 'FixYourBoard rebuilt in-stock $250 + $50 core', 'repair_provider', 'https://mail.fixyourboard.com/legacy/in_stock.html', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. Group includes WB27K5202 343436 948315.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wb27k5073', 'WB27K5073', 'WB27K5073', 'GE', '', 'Control board',
  'found_lead', 'Circuit Board Medics repair $479.98', 'repair_provider', 'https://circuitboardmedics.com/general-electric/', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. GE/Kenmore/Hotpoint common board per listing.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wr17x10191', 'WR17X10191', 'WR17X10191', 'GE', '', '',
  'reported_nla', 'No lead recorded', 'retailer', 'https://appliancemasters.com/geh/product/wr17x10191/', 'Appliance type: Refrigerator. Reported status (2026-12-19): NLA discontinued. Needs model identification.',
  'editorial', 1, 1, 0, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-ge-wr09x10016', 'WR09X10016', 'WR09X10016', 'GE', '', '',
  'reported_nla', 'No lead recorded', 'retailer', 'https://appliancemasters.com/geh/product/WR09X10016/', 'Appliance type: Refrigerator. Reported status (2026-12-19): NLA discontinued. Needs model identification.',
  'editorial', 1, 1, 0, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-kenmore-4167970', '4167970', '4167970', 'Kenmore', '850.4277892', 'Thermostat',
  'reported_nla', 'NOS eBay lead', 'forum', 'https://www.reddit.com/r/appliancerepair/comments/1agdr6u/help_finding_discontinued_replacement_part/', 'Appliance type: Wall Oven. Reported status (2026-12-19): Discontinued no replacement. Kenmore number 22487. Poster reported NOS sold on eBay weeks earlier.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-kenmore-3953935', '3953935', '3953935', 'Kenmore', '110.13202200', 'Timer',
  'reported_nla', 'Rebuilt timer lead (PartsSimple)', 'forum', 'https://www.reddit.com/r/appliancerepair/comments/15382x8/is_this_fixable_parts_are_no_longer_available/', 'Appliance type: Washer. Reported status (2026-12-19): Parts no longer available. Also WP3953935. Rebuilt with warranty per comment. Verify fitment.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-frigidaire-318010700', '318010700', '318010700', 'Frigidaire', '', 'Control board',
  'reported_nla', 'Repair leads: FixYourBoard $325 Circuit Board Medics $299.99 GAP $198.55', 'forum', 'https://www.appliancepartspros.com/questions-for-frigidaire-clock-timer-318010700-ap2127072.html', 'Appliance type: Oven. Reported status (2026-12-19): Permanently discontinued no replacement. Multiple Q&A confirm discontinued. Repair pages: https://www.fixyourboard.com/boards/318010700.html and https://circuitboardmedics.com/318010700-oven-control-board-repair/',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-frigidaire-318012913', '318012913', '318012913', 'Frigidaire', 'FED355CCT', 'Control board',
  'found_lead', 'FixYourBoard repair $160', 'repair_provider', 'https://www.fixyourboard.com/boards/318012913.html', 'Appliance type: Oven. Reported status (2026-12-19): Repair lead available. Fits FED355CCT FED367CET FES355CCT FES367CET series per listing.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-frigidaire-241891608', '241891608', '241891608', 'Frigidaire', 'FPRU19F8RFF', 'LED power supply board',
  'reported_nla', 'Circuit Board Medics repair / used lead', 'forum', 'https://www.techtownforum.com/forums/discussion/241891608-power-supply-availability/', 'Appliance type: Refrigerator. Reported status (2026-12-19): Discontinued. Unit 7 years old per poster. Frigidaire said no longer made/available per comment.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-frigidaire-5306590805', '5306590805', '5306590805', 'Frigidaire', '', 'Surface element 8 inch',
  'reported_nla', 'No lead recorded', 'forum', 'https://appliancepartspros.com/detail-qa.aspx?parturl=frigidaire-surface-element-8-5306590805-ap2591887&s=', 'Appliance type: Range. Reported status (2026-12-19): Permanently discontinued no source. Answer: permanently discontinued no source or replacement known.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-frigidaire-318024749', '318024749', '318024749', 'Frigidaire', '', 'Oven door hinge',
  'reported_nla', 'Used parts store / eBay suggested', 'retailer', 'https://applianceparts365.com/shop/rpw1208-frigidaire-range-stove-oven-door-hinge-318024749-711405', 'Appliance type: Range. Reported status (2026-12-19): NLA no longer being made. Listing states NLA cannot be added to cart.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-frigidaire-316436297', '316436297', '316436297', 'Frigidaire', '', 'Panel',
  'reported_nla', 'No lead recorded', 'retailer', 'https://appliancemasters.com/frg/product/316436297/', 'Reported status (2026-12-19): NLA sold out. Needs model identification.',
  'editorial', 1, 1, 0, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-frigidaire-318012901', '318012901', '318012901', 'Frigidaire', '', 'Clock timer EOC control board',
  'found_lead', 'GAP return-for-repair $182.64', 'repair_provider', 'https://www.genuineapplianceparts.com/category/Obsolete_Control_Repair/c61p6', 'Appliance type: Oven/Range. Reported status (2026-12-19): Repair lead available. Also AP2127092 499500. RFR requires sending defective control.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-lg-4986er1006a', '4986ER1006A', '4986ER1006A', 'LG', 'WD-1481RD', 'Door seal',
  'reported_nla', 'Close variant 4986ER1005A discussed (unverified)', 'forum', 'https://www.reddit.com/r/appliancerepair/comments/olduth/what_do_you_do_with_discontinued_machines_lg/', 'Appliance type: Washer. Reported status (2026-12-19): No longer available anywhere. Do not claim 1005A fits. Needs model/serial verification.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-lg-ebr33640918', 'EBR33640918', 'EBR33640918', 'LG', 'DLG2241W', 'Main control board',
  'reported_nla', 'Used eBay lead', 'forum', 'https://www.reddit.com/r/appliancerepair/comments/170mhco/anyone_know_a_good_place_to_look_for_a_controller/', 'Appliance type: Dryer. Reported status (2026-12-19): NLA. Answer says NLA through traditional suppliers. eBay options noted.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-lg-ebr79523101', 'EBR79523101', 'EBR79523101', 'LG', 'WT5680HVA', 'Main control board',
  'reported_nla', 'Refurbishing company suggested', 'retailer', 'https://partsdr.com/part/ebr79523101-main-control-board', 'Appliance type: Washer. Reported status (2026-12-19): Discontinued no substitute. Also EBR76458301 identifier listed.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-lg-ebr78534101', 'EBR78534101', 'EBR78534101', 'LG', '', 'Main control board',
  'reported_nla', 'Refurbished lead ShopJimmy $90', 'forum', 'https://www.reddit.com/r/appliancerepair/comments/1tbykih/lg_washer_main_control_board_failed_where_and_how/', 'Appliance type: Washer. Reported status (2026-12-19): NLA (replacement also NLA). Substitution for EBR77636201. Original sticker also shows EBR75048113. Verify which number applies.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-samsung-da4100585a', 'DA41-00585A', 'DA4100585A', 'Samsung', '', 'Control board',
  'reported_nla', 'Circuit Board Medics / CoreCentric repair consultation', 'forum', 'https://www.appliancepartspros.com/answers-for-samsung-main-control-board-da41-00293a-ap4137443-question-213239.html', 'Appliance type: Refrigerator. Reported status (2026-12-19): Discontinued no substitute. Answer explicitly lists discontinued no substitute and suggests refurbishing companies.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-samsung-da4100293a', 'DA41-00293A', 'DA4100293A', 'Samsung', '', 'Main control board',
  'reported_nla', 'Repair consultation suggested', 'retailer', 'https://www.appliancepartspros.com/diy-stories-for-samsung-main-control-board-da41-00293a-ap4137443.html', 'Appliance type: Refrigerator. Reported status (2026-12-19): Discontinued not available. Page states discontinued by manufacturer no longer available.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-samsung-da4100651a', 'DA41-00651A', 'DA4100651A', 'Samsung', '', 'Main control board',
  'reported_nla', 'Refurbishing company suggested', 'retailer', 'https://partsdr.com/part/da41-00651a-main-control-board', 'Appliance type: Refrigerator. Reported status (2026-12-19): Discontinued no substitute. Identifiers include AP4980172 PS4140011.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-samsung-da4100669a', 'DA41-00669A', 'DA4100669A', 'Samsung', '', 'Power control board',
  'reported_nla', 'Compatible part found per one DIY story (unverified)', 'retailer', 'https://www.appliancepartspros.com/diy-stories-for-samsung-assy-pcb-main-da41-00669a-ap4909012.html', 'Appliance type: Refrigerator. Reported status (2026-12-19): Discontinued not available. Record compatible-part story as unverified lead only.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-samsung-da4100396a', 'DA41-00396A', 'DA4100396A', 'Samsung', '', 'Main control board',
  'found_lead', 'UpFix repair service 5-7 business days', 'repair_provider', 'https://forum.upfix.com/refrigerator/samsung-refrigerator-control-board-repair-2/', 'Appliance type: Refrigerator. Reported status (2026-12-19): Repair lead available. Also DA41-00396H as replacement per poster. Confirm exact board number.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-samsung-da9713074c', 'DA97-13074C', 'DA9713074C', 'Samsung', 'RF220NCTASR', 'Freezer handle kit',
  'reported_nla', 'No lead recorded', 'forum', 'https://www.justanswer.com/appliance/uwzbf-samsung-fridge-right-side-shelf-part.html', 'Appliance type: Refrigerator. Reported status (2026-12-19): Discontinued NLA. Answer states Samsung confirms NLA checked several distributors.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
INSERT OR IGNORE INTO cases (
  id, part_number, normalized_part_number, brand, appliance_model, part_name,
  report_status, candidate_number, source_type, source_url, notes,
  contributor_type, is_public, is_seed, is_indexable, created_at
) VALUES (
  'curated-samsung-dc3100054a', 'DC31-00054A', 'DC3100054A', 'Samsung', '', 'Drain pump',
  'reported_nla', 'Aftermarket direct replacement Choice DC31-00054ACM', 'other', 'https://aftermarketapplianceparts.ca/blogs/appliance-repair/where-to-buy-discontinued-appliance-parts', 'Appliance type: Washer. Reported status (2026-12-19): NLA. Aftermarket lead only. Verify fitment by model. Blog states 16-month warranty for Choice parts.',
  'editorial', 1, 1, 1, '2026-12-19T12:00:00Z'
);
