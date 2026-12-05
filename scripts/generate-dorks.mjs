#!/usr/bin/env node
/**
 * Zero-dependency CLI helper to generate Google search operators
 * for discovering high-intent Reddit threads ranking on Search and AI Overviews.
 *
 * Usage:
 *   node scripts/generate-dorks.mjs --brand "Acme" --competitors "RivalA,RivalB" --niche "email deliverability"
 *   node scripts/generate-dorks.mjs --niche "postgres monitoring" --sub "devops,PostgreSQL" --format json
 */

const args = process.argv.slice(2);

function getArg(flag, fallback = "") {
  const idx = args.indexOf(flag);
  if (idx === -1 || idx + 1 >= args.length) return fallback;
  return args[idx + 1];
}

function hasFlag(flag) {
  return args.includes(flag);
}

if (hasFlag("--help") || hasFlag("-h") || args.length === 0) {
  console.log(`Usage:
  node scripts/generate-dorks.mjs [options]

Options:
  --brand <name>           Your brand or product name
  --competitors <a,b,c>    Comma-separated list of competitors
  --niche <keyword>        Core category or problem phrase
  --sub <s1,s2>            Optional comma-separated subreddits (without r/)
  --year <YYYY>            Optional recency year filter (e.g. 2026)
  --format <md|json>       Output format (default: md)
  -h, --help               Show this help message
`);
  process.exit(0);
}

const brand = getArg("--brand").trim();
const niche = getArg("--niche").trim();
const year = getArg("--year").trim();
const format = getArg("--format", "md").toLowerCase();

const competitors = getArg("--competitors")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const subs = getArg("--sub")
  .split(",")
  .map((s) => s.trim().replace(/^r\//i, ""))
  .filter(Boolean);

const siteScope =
  subs.length > 0
    ? `(${subs.map((s) => `site:reddit.com/r/${s}/comments`).join(" OR ")})`
    : "site:reddit.com/r/*/comments";

const yearSuffix = year ? ` "${year}"` : "";

function googleUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

const results = [];

function addQuery(category, query) {
  results.push({
    category,
    query,
    url: googleUrl(query),
  });
}

if (niche) {
  addQuery(
    "Buyer Recommendations",
    `${siteScope} "${niche}" ("recommend" OR "best" OR "which tool" OR "what do you use")${yearSuffix}`
  );
  addQuery(
    "Pain Points & Switching",
    `${siteScope} "${niche}" ("frustrated" OR "switching from" OR "too expensive" OR "worth it")${yearSuffix}`
  );
  addQuery(
    "Comparisons & Stack Reviews",
    `${siteScope} "${niche}" ("vs" OR "compared to" OR "pros and cons")${yearSuffix}`
  );
}

for (const comp of competitors) {
  addQuery(
    `Competitor Alternatives (${comp})`,
    `${siteScope} "${comp}" ("alternative" OR "alternatives" OR "instead of" OR "leaving")${yearSuffix}`
  );
  addQuery(
    `Competitor Complaints (${comp})`,
    `${siteScope} "${comp}" ("pricing" OR "support" OR "broken" OR "canceled" OR "review")${yearSuffix}`
  );
}

if (brand) {
  addQuery(
    `Brand Mentions (${brand})`,
    `site:reddit.com "${brand}"${yearSuffix}`
  );
  addQuery(
    `Brand Reviews & Reputation (${brand})`,
    `site:reddit.com "${brand}" ("review" OR "legit" OR "worth it" OR "experience")${yearSuffix}`
  );
}

if (results.length === 0) {
  console.error("Provide at least one of --brand, --competitors, or --niche.");
  process.exit(1);
}

if (format === "json") {
  console.log(JSON.stringify(results, null, 2));
} else {
  console.log("# Reddit SEO Search Operators\n");
  console.log("| Category | Search Query | Google Link |");
  console.log("| :--- | :--- | :--- |");
  for (const item of results) {
    const escapedQuery = item.query.replace(/\|/g, "\\|");
    console.log(`| ${item.category} | \`${escapedQuery}\` | [Run Search](${item.url}) |`);
  }
}
