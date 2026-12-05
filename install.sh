#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SOURCE_DIR="${SCRIPT_DIR}/skills"

SCOPE="global"
TARGET="all"

usage() {
  cat <<EOF
Usage: ./install.sh [OPTIONS]

Install JB2302 Reddit Marketing Skills for AI coding agents.

Options:
  --global     Install to home directories (~/.agents/skills and ~/.claude/skills) [default]
  --project    Install to current working directory (./.agents/skills and ./.claude/skills)
  --agents     Install only to .agents/skills (Codex, Gemini CLI, Cursor, Copilot, Antigravity)
  --claude     Install only to .claude/skills (Claude Code)
  -h, --help   Show this help message
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --global)  SCOPE="global"; shift ;;
    --project) SCOPE="project"; shift ;;
    --agents)  TARGET="agents"; shift ;;
    --claude)  TARGET="claude"; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1"; usage; exit 1 ;;
  esac
done

if [[ ! -d "$SOURCE_DIR" ]]; then
  echo "Error: skills/ directory not found at ${SOURCE_DIR}"
  exit 1
fi

if [[ "$SCOPE" == "global" ]]; then
  AGENTS_DEST="${HOME}/.agents/skills"
  CLAUDE_DEST="${HOME}/.claude/skills"
else
  AGENTS_DEST="${PWD}/.agents/skills"
  CLAUDE_DEST="${PWD}/.claude/skills"
fi

install_to_dir() {
  local dest="$1"
  mkdir -p "$dest"
  for skill_path in "${SOURCE_DIR}"/*; do
    if [[ -d "$skill_path" && -f "${skill_path}/SKILL.md" ]]; then
      local skill_name
      skill_name="$(basename "$skill_path")"
      rm -rf "${dest:?}/${skill_name}"
      cp -R "$skill_path" "${dest}/${skill_name}"
      echo "  Installed: ${skill_name} -> ${dest}/${skill_name}"
    fi
  done
}

echo "Installing jb2302/reddit-marketing-skills (${SCOPE} scope)..."

if [[ "$TARGET" == "all" || "$TARGET" == "agents" ]]; then
  echo "Target: Shared Agent Skills (${AGENTS_DEST})"
  install_to_dir "$AGENTS_DEST"
fi

if [[ "$TARGET" == "all" || "$TARGET" == "claude" ]]; then
  echo "Target: Claude Code (${CLAUDE_DEST})"
  install_to_dir "$CLAUDE_DEST"
fi

echo "Done. Restart your agent session or run /skills to verify installation."
