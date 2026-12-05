---
name: subreddit-research
description: Research, score, and shortlist target subreddits by buyer density, moderation strictness, self-promotion rules, and flair norms before posting. Use when selecting communities for a product launch, B2B SaaS outreach, or ongoing participation. Do NOT use for finding specific Google-ranking threads (use reddit-seo-finder) or writing replies (use reddit-comment-drafter).
license: MIT
metadata:
  author: jb2302
  version: "1.0.0"
---

# Subreddit Research

Build a vetted shortlist of communities where target buyers ask real questions and where transparent, helpful participation is permitted.

## Workflow

1. **Map 3 Community Tiers:**
   - **Tier 1 (Role/Buyer Communities):** Where the ICP hangs out (for example, `r/sysadmin`, `r/ecommerce`, `r/agency`).
   - **Tier 2 (Problem/Workflow Communities):** Where the exact problem is discussed (for example, `r/PostgreSQL`, `r/SEO`, `r/emailmarketing`).
   - **Tier 3 (Competitor/Adjacent Tool Communities):** Official or unofficial user communities for neighboring tools.
2. **Pull Live Activity (Optional CLI):**
   If terminal access is available, sample live post velocity and topics using:
   `node scripts/fetch-subreddit-rss.mjs --sub <name> --sort new --limit 15`
3. **Score Every Candidate:**
   Read `references/audit-rubric.md` and score each subreddit across Buyer Fit, Mod Strictness, Self-Promo Policy, and Discussion Depth.
4. **Flag Participation Rules:**
   Identify required post flairs, weekly promo megathreads, minimum karma or account age gates, and strict "no links" rules.

## Never Do

* Never recommend spamming links across unrelated subreddits.
* Never treat high subscriber counts alone as proof of buyer intent (small 15k to 80k niche subs often convert far better than 2M+ general subs).
* Never invent live subreddit rules if you have not verified them; mark unverified rules as `Verify sidebar before posting`.

## Output Format

Return a Markdown table with these columns:
`| Subreddit | Tier | Buyer Fit (1-5) | Promo Risk (Low/Med/High) | Best Entry Angle | Sidebar Check Needed |`

Follow the table with a **Top 3 Priority Recommendations** list explaining the first non-promotional contribution to make in each community.
