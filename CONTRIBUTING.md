# Contributing to Reddit Marketing Skills

Pull requests are welcome for new search dorks, AutoModerator YAML rules, thread reply frameworks, and bug fixes in the Node.js CLI helpers.

## Rules for Contributions

1. **Compliance first:** Never submit workflows involving astroturfing, vote manipulation, account farming, scraping private user data, or automated bulk posting.
2. **Follow `agentskills.io` frontmatter rules:**
   - `name` must match the parent directory name (lowercase letters, numbers, and hyphens only).
   - `description` must be under 1,024 characters and state both when to trigger and when not to trigger.
   - Keep `SKILL.md` concise (under 200 lines) and place detailed checklists or templates inside `references/`.
3. **Zero dependencies for scripts:** Helper scripts in `scripts/` must run on standard Node.js 20+ without requiring `npm install`.
4. **Plain, direct copy:** Avoid AI filler words, hype adjectives, and promotional templates.

## Submitting a PR

1. Fork the repository and create a feature branch.
2. Test your changes locally in at least one compatible agent (Claude Code, Codex, Gemini CLI, or Cursor).
3. Open a pull request describing the workflow you added or fixed.
