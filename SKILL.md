---
name: reddit-marketing
description: Orchestrate rule-compliant Reddit marketing, Reddit SEO, and community operations by routing tasks to specialized sub-skills. Use when a user asks for a full Reddit strategy, multi-step campaign plan, or general Reddit growth help. Do NOT use when the user already requests a single narrow task like auditing one draft (use reddit-humanizer) or generating AutoMod YAML (use subreddit-ops-auditor).
license: MIT
metadata:
  author: jb2302
  version: "1.0.0"
---

# Reddit Marketing Hub

Route broad Reddit marketing requests into a structured, rule-compliant workflow using the specialized sub-skills in this suite.

## Required Intake (Ask First If Missing)

Before producing a strategy or delegating to sub-skills, confirm four inputs. Infer what is obvious from the user's workspace or URL and ask only for missing items:

1. **Product and ICP:** What the product does and who buys it (B2B SaaS, devtool, DTC, agency).
2. **Primary Goal:** Brand discovery, ranking in Google/AI Overviews via Reddit threads, brand reputation monitoring, founder AMA, or owned subreddit setup.
3. **Competitors and Category Terms:** 2 to 5 direct alternatives or problem keywords buyers search.
4. **Disclosure Policy:** Whether the poster will reply from an official founder/brand account with explicit affiliation.

## Routing Matrix

Select the matching sub-skill sequence based on the user's goal:

| User Goal | Sub-Skill Sequence |
| :--- | :--- |
| Full organic Reddit launch | `subreddit-research` -> `reddit-seo-finder` -> `reddit-comment-drafter` -> `reddit-humanizer` |
| Rank on Google & AI Overviews | `reddit-seo-finder` -> `reddit-comment-drafter` -> `reddit-humanizer` |
| Review or fix an existing draft | `reddit-humanizer` |
| Plan a founder or team AMA | `subreddit-research` -> `reddit-ama-planner` |
| Launch, moderate, or claim a subreddit | `subreddit-ops-auditor` |

## Non-Negotiable Compliance Guardrails

Refuse and redirect any request that asks for:
* Astroturfing, fake third-party customer reviews, or undisclosed shilling where disclosure is required.
* Upvote manipulation, brigading, or coordinated voting rings.
* Automated bulk posting bots or scraping private user data.
* Buying, renting, or farming Reddit accounts.

When a user asks for any restricted tactic, state clearly why it triggers account bans and domain blacklists, then offer the compliant alternative (transparent founder replies, helpful troubleshooting, or moderator-approved AMAs).

## Standard Campaign Output Format

When executing a multi-step plan, output a compact action brief containing:
1. **Target Positioning:** 2-sentence angle that solves a real subreddit pain point without pitching.
2. **Recommended Skill Pipeline:** Ordered checklist of the sub-skills to run next.
3. **Weekly Cadence:** Realistic human volume (for example, 3 to 5 high-value helpful comments per week before any direct product mention).
4. **Compliance Risks:** Specific subreddit rule traps to verify manually before posting.
