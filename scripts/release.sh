#!/bin/sh
# Copies the `dev` branch to `main` (the branch GitHub Pages deploys) without
# src/posts/drafts. It adds one "release" commit to main whose files are
# exactly dev's minus the drafts; it never checks main out, so your working
# copy stays on dev. Push main yourself to deploy: git push origin main
set -eu

git rev-parse --verify -q dev >/dev/null || { echo "no dev branch"; exit 1; }
git rev-parse --verify -q main >/dev/null || { echo "no main branch"; exit 1; }

if [ "$(git branch --show-current)" = "dev" ] && [ -n "$(git status --porcelain)" ]; then
  echo "dev has uncommitted changes: commit them first."
  exit 1
fi

index=$(mktemp)
trap 'rm -f "$index"' EXIT
GIT_INDEX_FILE=$index git read-tree dev
GIT_INDEX_FILE=$index git rm -r -q --cached --ignore-unmatch src/posts/drafts
tree=$(GIT_INDEX_FILE=$index git write-tree)

if [ "$tree" = "$(git rev-parse 'main^{tree}')" ]; then
  echo "main is already up to date with dev."
  exit 0
fi

commit=$(git commit-tree "$tree" -p main -m "release: dev $(git rev-parse --short dev)")
git update-ref refs/heads/main "$commit" "$(git rev-parse main)"
echo "main -> $(git rev-parse --short main) (from dev $(git rev-parse --short dev))."
echo "Deploy with: git push origin main"
