#!/usr/bin/env node
/**
 * Zero-dependency CLI helper to fetch recent posts from a subreddit's public RSS feed
 * and optionally filter them by buyer-intent keywords.
 *
 * Usage:
 *   node scripts/fetch-subreddit-rss.mjs --sub SaaS --keywords "alternative,recommend,pricing"
 *   node scripts/fetch-subreddit-rss.mjs --sub devops --sort new --limit 25 --format json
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

if (hasFlag("--help") || hasFlag("-h") || !getArg("--sub")) {
  console.log(`Usage:
  node scripts/fetch-subreddit-rss.mjs --sub <subreddit> [options]

Options:
  --sub <name>             Subreddit name without r/ (required)
  --sort <new|hot|top>     Feed sort order (default: new)
  --keywords <k1,k2>       Optional comma-separated filter keywords (case-insensitive)
  --limit <number>         Max items to display (default: 15)
  --format <md|json>       Output format (default: md)
  -h, --help               Show this help message
`);
  process.exit(0);
}

const sub = getArg("--sub").trim().replace(/^r\//i, "");
const sort = ["new", "hot", "top"].includes(getArg("--sort", "new"))
  ? getArg("--sort", "new")
  : "new";
const limit = Math.max(1, Math.min(100, Number.parseInt(getArg("--limit", "15"), 10) || 15));
const format = getArg("--format", "md").toLowerCase();
const keywords = getArg("--keywords")
  .split(",")
  .map((k) => k.trim().toLowerCase())
  .filter(Boolean);

const rssUrl = `https://www.reddit.com/r/${encodeURIComponent(sub)}/${sort}/.rss`;

function decodeXml(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i"));
  return match ? decodeXml(match[1]) : "";
}

function extractHref(block) {
  const match = block.match(/<link[^>]+href="([^"]+)"/i);
  return match ? match[1] : "";
}

async function main() {
  const response = await fetch(rssUrl, {
    headers: {
      "User-Agent": "jb2302-reddit-marketing-skills/1.0.0 (public RSS reader)",
      Accept: "application/atom+xml, application/xml, text/xml",
    },
  });

  if (!response.ok) {
    console.error(`Failed to fetch ${rssUrl}: HTTP ${response.status}`);
    process.exit(1);
  }

  const xml = await response.text();
  const entryMatches = xml.match(/<entry>[\s\S]*?<\/entry>/gi) || [];

  const parsed = entryMatches.map((entry) => {
    const title = extractTag(entry, "title");
    const link = extractHref(entry);
    const updated = extractTag(entry, "updated");
    const author = extractTag(entry, "name");
    const content = extractTag(entry, "content");
    const searchable = `${title} ${content}`.toLowerCase();
    const matchedKeywords = keywords.filter((kw) => searchable.includes(kw));

    return {
      title,
      link,
      author,
      updated,
      matchedKeywords,
    };
  });

  const filtered =
    keywords.length > 0
      ? parsed.filter((item) => item.matchedKeywords.length > 0)
      : parsed;

  const output = filtered.slice(0, limit);

  if (format === "json") {
    console.log(JSON.stringify({ subreddit: sub, sort, count: output.length, items: output }, null, 2));
    return;
  }

  console.log(`# r/${sub} (${sort}) - ${output.length} matching thread(s)\n`);
  if (output.length === 0) {
    console.log("No matching threads found in the current RSS window.");
    return;
  }

  console.log("| Title | Author | Matched Keywords | Updated |");
  console.log("| :--- | :--- | :--- | :--- |");
  for (const item of output) {
    const safeTitle = item.title.replace(/\|/g, "\\|");
    const kwText = item.matchedKeywords.length > 0 ? item.matchedKeywords.join(", ") : "-";
    const shortDate = item.updated ? item.updated.slice(0, 10) : "-";
    console.log(`| [${safeTitle}](${item.link}) | ${item.author || "-"} | ${kwText} | ${shortDate} |`);
  }
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});
