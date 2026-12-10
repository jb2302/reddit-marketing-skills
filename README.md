# Reddit Marketing Skills

Open-source Agent Skills (`SKILL.md`) and zero-dependency Node.js CLI helpers for rule-compliant Reddit marketing, Reddit SEO thread discovery, human-voice comment drafting, and subreddit operations.

Compatible with **Claude Code**, **OpenAI Codex**, **Gemini CLI**, **Cursor**, **GitHub Copilot**, and **Antigravity**.

[![License: MIT](https://img.shields.io/badge/License-MIT-111111.svg?style=flat-square)](LICENSE)
[![Standard: Agent Skills](https://img.shields.io/badge/Spec-agentskills.io-0A66C2.svg?style=flat-square)](https://agentskills.io/specification)
[![Release](https://img.shields.io/badge/Release-v1.0.0-2EA043.svg?style=flat-square)](CHANGELOG.md)

---

## Quick Start

### Option 1: Universal Skills CLI (Recommended)

Install across Claude Code, Codex, Cursor, Gemini CLI, and Copilot in one command:

```bash
npx skills add jb2302/reddit-marketing-skills
```

### Option 2: Gemini CLI Native Install

```bash
gemini skills install https://github.com/jb2302/reddit-marketing-skills
```

### Option 3: Local Clone + Installer Script

```bash
git clone https://github.com/jb2302/reddit-marketing-skills.git
cd reddit-marketing-skills
chmod +x install.sh

# Install globally for all supported agents (~/.agents/skills + ~/.claude/skills)
./install.sh --global

# Or install into the current project only (./.agents/skills + ./.claude/skills)
./install.sh --project
```

---

## How the Workflow Connects

```mermaid
flowchart LR
    A[1. subreddit-research<br/>Audit rules & buyer fit] --> B[2. reddit-seo-finder<br/>Find ranking threads]
    B --> C[3. reddit-comment-drafter<br/>Draft contextual reply]
    C --> D[4. reddit-humanizer<br/>Strip AI slop & promo tells]
```

---

## Before vs. After (`reddit-humanizer`)

Most AI-generated Reddit replies get removed by moderators or downvoted within minutes because they read like ads. `reddit-humanizer` runs a compliance and tone gate before anything gets posted.

**Before (Generic AI Draft - High Removal Risk):**
> Great question! Navigating SEO tools can be tough, and you're not alone. Our game-changing platform AcmeSEO seamlessly revolutionizes rank tracking with cutting-edge AI insights. Check out our free trial today to supercharge your workflow!

**After (`reddit-humanizer` Rewrite - Disclosure Compliant & Useful):**
> If you only need weekly rank checks on under 500 keywords, you can skip the $150/mo suites and pull Search Console data into Looker Studio for free. Where paid trackers start making sense is spotting sudden page-level drops across client sites. Full disclosure: I built AcmeSEO for that exact drop-diagnosis step, though Ahrefs or SE Ranking also cover it if you already pay for them.

---

## Included Skills

| Skill | Purpose | Trigger Example |
| :--- | :--- | :--- |
| **`reddit-marketing`** | Hub router that sequences the right sub-skills for a full campaign | *"Build a 30-day Reddit plan for my B2B SaaS."* |
| **`subreddit-research`** | Evaluates subreddit rules, self-promo limits, flair norms, and buyer density | *"Find safe subreddits for a Postgres monitoring tool."* |
| **`reddit-seo-finder`** | Builds `site:reddit.com` search operators to uncover threads ranking on Google and AI Overviews | *"Find ranking Reddit threads comparing us to Competitor X."* |
| **`reddit-comment-drafter`** | Writes 2 to 3 natural, non-promotional replies matched to thread intent | *"Draft a helpful reply to this troubleshooting thread."* |
| **`reddit-humanizer`** | Audits drafts for AI cliches, promotional language, and rule violations | *"Audit this Reddit reply before I post it."* |
| **`reddit-ama-planner`** | Creates moderator pitch messages, proof checklists, and AMA host prep sheets | *"Plan a founder AMA in r/SaaS."* |
| **`subreddit-ops-auditor`** | Generates `AutoModerator` YAML rules and `r/redditrequest` claim checklists | *"Write AutoMod rules to block spam links in our brand subreddit."* |

---

## Zero-Dependency CLI Helpers

Requires Node.js 20+. No `npm install` needed.

```bash
# Generate Google search operator URLs for high-intent Reddit threads
node scripts/generate-dorks.mjs --brand "Acme" --competitors "RivalA,RivalB" --niche "email deliverability"

# Pull recent posts from a subreddit's public RSS feed and filter by buyer keywords
node scripts/fetch-subreddit-rss.mjs --sub SaaS --keywords "alternative,recommend,pricing"
```

---

## Compliance & Ethics Guardrails

Every skill in this repository enforces strict community rules:
* No astroturfing or pretending to be an unaffiliated customer when disclosure is appropriate.
* No upvote manipulation, automated bulk posting, or account farming workflows.
* Always verify live subreddit sidebar rules before submitting any post or comment.

---

## Maintainer

Built and maintained by **[JB2302](https://jb2302.com/)**.
* [Reddit Comment Checker](https://jb2302.com/tools/reddit-comment-checker/)
  
Need human-written, managed execution instead of DIY workflows?
* [Managed Reddit Marketing](https://jb2302.com/reddit-marketing-service/)
* [Reddit SEO & AI Visibility](https://jb2302.com/reddit-seo-service/)
* [Reddit Compliance & Ethics Guide](https://jb2302.com/blog/reddit-compliance-and-ethics/)

## License

MIT License. See [LICENSE](LICENSE) for details.
