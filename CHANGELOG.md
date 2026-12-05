# Changelog

All notable changes to this repository are documented here.

## [1.0.0] - 2026-12-05

### Added
- 7 Agent Skills following the `agentskills.io` `SKILL.md` specification:
  - `reddit-marketing` (hub router)
  - `subreddit-research` (with `references/audit-rubric.md`)
  - `reddit-seo-finder` (with `references/search-dorks.md`)
  - `reddit-comment-drafter` (with `references/thread-archetypes.md`)
  - `reddit-humanizer` (with `references/anti-slop-rules.md`)
  - `reddit-ama-planner` (with `references/mod-pitch-templates.md`)
  - `subreddit-ops-auditor` (with `references/automod-snippets.yaml` and `references/claim-checklist.md`)
- Two zero-dependency Node.js 20+ CLI helpers:
  - `scripts/generate-dorks.mjs`
  - `scripts/fetch-subreddit-rss.mjs`
- Cross-agent `install.sh` installer supporting `.agents/skills/` and `.claude/skills/`.
