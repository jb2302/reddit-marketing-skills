---
name: subreddit-ops-auditor
description: Generate AutoModerator YAML rules, sidebar policies, moderation workflows, and r/redditrequest subreddit claim checklists for owned brand communities. Use when launching, securing, moderating, or claiming a subreddit. Do NOT use for commenting in third-party communities (use reddit-comment-drafter) or finding ranking threads (use reddit-seo-finder).
license: MIT
metadata:
  author: jb2302
  version: "1.0.0"
---

# Subreddit Ops Auditor

Set up, harden, or prepare to claim an owned brand or topic subreddit using standard Reddit moderation practices.

## Workflow

Determine whether the user needs **A) Subreddit Setup & AutoMod Config** or **B) Abandoned Subreddit Claim Readiness**, then execute:

### Path A: Setup & AutoModerator Configuration
1. **Review Requirements:** Confirm community type (brand support, product community, industry hub), spam risks, and whether external links or competitor mentions should be filtered for mod review rather than silently removed.
2. **Generate Valid AutoModerator YAML:**
   Read `references/automod-snippets.yaml` and assemble only the rules the user needs. Ensure every rule block is separated by exactly `---` and uses valid Reddit AutoModerator YAML syntax.
3. **Draft Core Governance Docs:**
   Provide concise sidebar rules (5 to 7 max), post flairs, and a pinned welcome thread template.

### Path B: Subreddit Claim Readiness (`r/redditrequest`)
1. **Run Eligibility Check:**
   Read `references/claim-checklist.md` and evaluate the requesting account's age, karma, moderation activity, and the target subreddit's abandonment status.
2. **Draft the Claim Plan:**
   Write a realistic, community-first revitalization plan (mod cadence, anti-spam setup, clear rules) required for `r/redditrequest` review.

## Never Do

* Never generate AutoModerator rules designed to silence honest customer criticism silently without transparent rules; prefer `action: filter` (send to modqueue for human review) over blind censorship.
* Never advise violating Reddit's Moderator Code of Conduct (for example, demanding payment for mod actions or using bots to harass users).
* Never guarantee approval of an `r/redditrequest` submission; Reddit admins make the final call.

## Output Format

* **For Path A:** Complete copy-paste YAML block for `wiki/config/automoderator` (with comments explaining each rule) plus a **Sidebar Rules & Flairs** checklist.
* **For Path B:** Readiness Scorecard (Pass/Fail per requirement) plus a clean `r/redditrequest` submission draft.
