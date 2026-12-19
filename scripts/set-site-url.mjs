import fs from "node:fs";
import path from "node:path";

const rawUrl = process.argv[2];
if (!rawUrl) {
  console.error("Usage: npm run set-url -- https://your-domain.com");
  process.exit(1);
}

let origin;
try {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "https:") throw new Error("HTTPS required");
  origin = parsed.origin;
} catch (err) {
  console.error("Invalid HTTPS URL:", rawUrl);
  process.exit(1);
}

const targets = [
  "public/index.html",
  "public/guides/discontinued-appliance-parts/index.html",
];

const PLACEHOLDER = "__PARTS_RESCUE_SITE_URL__";

for (const rel of targets) {
  const full = path.resolve(process.cwd(), rel);
  if (!fs.existsSync(full)) continue;
  const content = fs.readFileSync(full, "utf8");
  const updated = content.replaceAll(PLACEHOLDER, origin);
  fs.writeFileSync(full, updated, "utf8");
  console.log(`Updated ${rel} -> ${origin}`);
}
