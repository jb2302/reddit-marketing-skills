---
name: reddit-humanizer
description: Audit and rewrite Reddit comments or posts to remove AI phrasing, promotional tells, and subreddit rule violations before publishing. Use when reviewing a draft reply, diagnosing why a comment feels spammy, or adapting brand messaging to community tone. Do NOT use for initial subreddit discovery (use subreddit-research) or drafting from scratch without context (use reddit-comment-drafter).
license: MIT
metadata:
  author: jb2302
  version: "1.0.0"
---

# Reddit Humanizer & Compliance Gate

Run every Reddit draft through a strict tone, anti-slop, and compliance review before publishing.

## Audit Workflow

Read `references/anti-slop-rules.md` and run four passes on the user's draft:

1. **AI Tell Detection:** Flag robotic openings, em dashes, formulaic binary contrasts ("not just X, it's Y"), buzzwords, and overly polished triads.
2. **Promotional & Rule Risk Check:** Check for undisclosed affiliation, hard CTAs, unrequested links, fake enthusiasm, or unsubstantiated claims.
3. **Specificity Check:** Flag vague advice that could apply to any thread and note where concrete numbers, steps, or constraints should replace fluff.
4. **Human Rewrite:** Rewrite the draft into concise, grounded Reddit prose that keeps the user's factual intent intact without inventing fake personal stories.

## Scoring Rubric (0 to 100)

* **85 to 100 (Ready to Post):** Natural peer tone, specific value, transparent disclosure if affiliated, zero spam triggers.
* **65 to 84 (Needs Light Edits):** Useful core point, but contains minor AI phrasing or slightly stiff corporate rhythm.
* **0 to 64 (High Removal Risk):** Reads like an ad or bot; requires a full rewrite before posting.

## Never Do

* Never invent fake user experiences ("I tried this last month and loved it") to hide brand affiliation.
* Never strip out necessary affiliation disclosures to make a post look organic.
* Never leave banned AI buzzwords or em dashes in the rewritten version.

## Output Format

1. **Naturalness & Compliance Score:** `XX / 100` with Pass/Revise verdict.
2. **Flagged Issues Table:** `| Original Phrase | Issue Type | Why Redditors Flag It |`
3. **Clean Rewrite:** Ready-to-post version formatted for Reddit.
4. **Manual Pre-Post Check:** 2-line reminder of what to confirm in the target subreddit's sidebar.
