#!/usr/bin/env bash
# claude-ship: branch -> verify -> version -> changelog -> commit -> push -> PR -> optional deploy.
#
# Usage:
#   scripts/claude-ship.sh "<what changed>" [patch|minor|major]
#
# Environment:
#   DRY_RUN=1          print every step, change nothing
#   DEPLOY_CMD="..."   optional deploy command, run only after all gates pass
#
# Stops at the first failing gate. Nothing is committed or pushed unless every gate passes.
set -euo pipefail

MSG="${1:?Usage: scripts/claude-ship.sh \"<what changed>\" [patch|minor|major]}"
BUMP="${2:-patch}"
DRY="${DRY_RUN:-0}"

case "$BUMP" in
  patch|minor|major) ;;
  *) echo "STOP: bump must be patch, minor, or major (got: $BUMP)" >&2; exit 1 ;;
esac

if [ "${#MSG}" -lt 10 ]; then
  echo "STOP: summary must be at least 10 characters so the changelog is useful." >&2
  exit 1
fi

step() { echo; echo "== $*"; }
run() {
  echo "+ $*"
  if [ "$DRY" != "1" ]; then "$@"; fi
}
stop() { echo "STOP: $*" >&2; exit 1; }

# Gate 1: feature branch, not main
step "Gate 1: branch"
BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [ "$BRANCH" = "main" ]; then
  stop "On main. Create a feature branch first: git checkout -b feat/<name>"
fi
echo "branch: $BRANCH"

# Gate 2: no secrets in the change set
step "Gate 2: secrets"
CHANGED="$(git status --porcelain | awk '{print $NF}')"
if printf '%s\n' "$CHANGED" | grep -E '(^|/)\.env($|\.)' | grep -v '\.env\.example$' >/dev/null; then
  stop "A real .env file is in the change set. Remove it; keep only .env.example."
fi
echo "no secret files in change set"

# Gate 3-7: install, lint, typecheck, build, tests
step "Gate 3: install from lockfile"
run npm ci

step "Gate 4: lint"
run npm run lint

step "Gate 5: typecheck"
run npx tsc --noEmit

step "Gate 6: production build"
run npm run build

step "Gate 7: tests (if present)"
run npm test --if-present

# Gate 8: version bump and changelog
step "Gate 8: version and changelog"
if [ "$DRY" = "1" ]; then
  echo "+ npm version $BUMP --no-git-tag-version"
  NEW="(next $BUMP version)"
else
  npm version "$BUMP" --no-git-tag-version >/dev/null
  NEW="$(node -p "require('./package.json').version")"
fi
echo "version: $NEW"

DATE="$(date -u +%Y-%m-%d)"
ENTRY="## v${NEW} - ${DATE}

- ${MSG}
"
if [ "$DRY" = "1" ]; then
  echo "+ prepend CHANGELOG.md entry for v${NEW}"
else
  if [ -f CHANGELOG.md ]; then
    TMP="$(mktemp)"
    { printf '%s\n' "$ENTRY"; cat CHANGELOG.md; } > "$TMP"
    mv "$TMP" CHANGELOG.md
  else
    printf '# Changelog\n\n%s\n' "$ENTRY" > CHANGELOG.md
  fi
fi

# Commit, push, PR
step "Commit"
run git add -A
run git commit -m "chore(release): v${NEW} - ${MSG}"

step "Push"
run git push -u origin "$BRANCH"

step "Pull request"
if command -v gh >/dev/null 2>&1; then
  run gh pr create --title "v${NEW}: ${MSG}" --body "Gates passed locally: npm ci, lint, typecheck, build, tests. Version ${NEW}."
else
  echo "gh CLI not found; open the pull request in the browser for branch $BRANCH."
fi

# Optional deploy
step "Deploy"
if [ -n "${DEPLOY_CMD:-}" ]; then
  run bash -c "$DEPLOY_CMD"
else
  echo "DEPLOY_CMD not set; skipping deploy. Set it only once the deploy target is confirmed."
fi

echo
echo "Done: v${NEW} ${DRY:+(dry run, nothing changed)}"
