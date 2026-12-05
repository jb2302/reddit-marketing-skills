---
name: reddit-seo-finder
description: Discover Reddit threads that already rank in Google Search and AI Overviews for commercial, comparison, and alternative queries using search operators and RSS checks. Use when finding high-intent threads for Reddit SEO or AEO visibility. Do NOT use for general subreddit discovery (use subreddit-research) or drafting comment text (use reddit-comment-drafter).
license: MIT
metadata:
  author: jb2302
  version: "1.0.0"
---

# Reddit SEO Thread Finder

Locate existing Reddit threads ranking for buyer-intent queries and new threads likely to rank in Google Search, ChatGPT, and Perplexity.

## Workflow

1. **Collect Seed Inputs:**
   Gather the brand name, 2 to 5 direct competitors, core problem phrases, and optional target subreddits.
2. **Generate Search Operators:**
   Read `references/search-dorks.md` for operator patterns. If terminal execution is available, run:
   `node scripts/generate-dorks.mjs --brand "<brand>" --competitors "<c1,c2>" --niche "<keyword>"`
3. **Sample Fresh Intent Threads (Optional CLI):**
   For real-time opportunities before a thread gets archived, run:
   `node scripts/fetch-subreddit-rss.mjs --sub <subreddit> --keywords "alternative,recommend,pricing,vs"`
4. **Prioritize Threads by Commercial Value & Eligibility:**
   Score discovered threads on four checks:
   - **Open for comments:** Not archived or locked.
   - **SERP/AI relevance:** Title matches a bottom-of-funnel query (`best X`, `X vs Y`, `X alternative`).
   - **Comment freshness:** Active within the last 6 months (or still receiving replies).
   - **Angle fit:** You can add concrete, experience-backed information missing from the top 3 existing comments.

## Never Do

* Never recommend commenting on locked or archived threads without flagging them.
* Never target threads where the product is a poor fit just to drop a brand name.
* Never promise guaranteed Google rankings or AI Overview citations.

## Output Format

1. **Ready-to-Run Search Operator Table:** Category, exact search string, and target intent.
2. **Prioritization Checklist:** Top 5 query angles ordered by buyer intent (Alternatives -> Comparisons -> Pricing/Switching -> Troubleshooting -> Brand Reputation).
3. **Next Step Handoff:** Specify which thread URLs to pass into `reddit-comment-drafter`.
